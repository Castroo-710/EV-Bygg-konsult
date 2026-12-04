<?php
// Receives the contact and booking forms and emails them to the company.
// POST /api/forfragan.php  (application/x-www-form-urlencoded)
// Responds with JSON: {"ok":true} or {"ok":false,"error":"..."}.
// Settings (SMTP password etc.) live in a config file that is NOT in git: see config.example.php.

declare(strict_types=1);

require __DIR__ . '/_smtp.php';

date_default_timezone_set('Europe/Stockholm');

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function respond(int $status, array $payload): never
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function loadConfig(): array
{
    // Preferred: outside the web root. Fallback: next to this script (protected by .htaccess).
    $candidates = [
        dirname(__DIR__, 2) . '/_privat/evbygg-config.php',
        __DIR__ . '/config.php',
    ];
    foreach ($candidates as $path) {
        if (@is_file($path)) {
            $config = require $path;
            if (is_array($config)) {
                return $config;
            }
        }
    }
    error_log('forfragan: config file missing');
    respond(500, ['ok' => false, 'error' => 'config']);
}

function field(string $key, int $maxLength): string
{
    $value = $_POST[$key] ?? '';
    if (!is_string($value)) {
        return '';
    }
    $value = trim($value);
    // Drop invalid UTF-8 and control characters (keep newlines and tabs for messages).
    $value = mb_convert_encoding($value, 'UTF-8', 'UTF-8');
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value) ?? '';
    return mb_substr($value, 0, $maxLength);
}

function singleLine(string $value): string
{
    return trim(preg_replace('/\s+/u', ' ', $value) ?? '');
}

/** Max $limit submissions per IP and hour. Stores only a hash of the IP. */
function rateLimited(array $config): bool
{
    $limit = (int) ($config['rate_limit_per_hour'] ?? 5);
    $dir = $config['rate_limit_dir'] ?? (sys_get_temp_dir() . '/evbygg-ratelimit');
    if (!is_dir($dir) && !@mkdir($dir, 0700, true)) {
        return false; // never block real customers because of a storage problem
    }
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $file = $dir . '/' . hash('sha256', $ip . ($config['rate_limit_salt'] ?? '')) . '.json';
    $now = time();
    $hits = @is_file($file) ? json_decode((string) @file_get_contents($file), true) : [];
    $hits = is_array($hits) ? $hits : [];
    $hits = array_values(array_filter($hits, fn ($t) => is_int($t) && $t > $now - 3600));
    if (count($hits) >= $limit) {
        return true;
    }
    $hits[] = $now;
    @file_put_contents($file, json_encode($hits), LOCK_EX);
    return false;
}

// ---------------------------------------------------------------------------

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'method']);
}

// Only accept posts from our own pages.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== strtok($_SERVER['HTTP_HOST'] ?? '', ':')) {
    respond(403, ['ok' => false, 'error' => 'origin']);
}

// Honeypot: bots fill in every field. Pretend success so they do not retry.
if (field('bot-field', 200) !== '') {
    respond(200, ['ok' => true]);
}

$config = loadConfig();

$formName = field('form-name', 20);
$forms = ['kontakt' => 'Kontakt', 'bokning' => 'Bokning'];
if (!isset($forms[$formName])) {
    respond(400, ['ok' => false, 'error' => 'form']);
}

$data = [
    'name' => singleLine(field('name', 100)),
    'email' => singleLine(field('email', 254)),
    'phone' => singleLine(field('phone', 40)),
    'preferredDate' => field('preferredDate', 10),
    'projectType' => singleLine(field('projectType', 100)),
    'message' => field('message', 5000),
    'source' => singleLine(field('source', 300)),
    'consent' => field('consent', 10),
];

$errors = [];
if ($data['name'] === '') {
    $errors[] = 'name';
}
if (filter_var($data['email'], FILTER_VALIDATE_EMAIL) === false) {
    $errors[] = 'email';
}
if ($data['phone'] !== '' && !preg_match('/^[0-9+\-\s()]{5,40}$/', $data['phone'])) {
    $errors[] = 'phone';
}
if ($data['preferredDate'] !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $data['preferredDate'])) {
    $errors[] = 'preferredDate';
}
if ($data['consent'] !== 'ja') {
    $errors[] = 'consent';
}
if ($formName === 'kontakt' && $data['message'] === '') {
    $errors[] = 'message';
}
if ($formName === 'bokning' && ($data['phone'] === '' || $data['projectType'] === '')) {
    $errors[] = $data['phone'] === '' ? 'phone' : 'projectType';
}
if ($errors) {
    respond(422, ['ok' => false, 'error' => 'validation', 'fields' => $errors]);
}

if (rateLimited($config)) {
    respond(429, ['ok' => false, 'error' => 'rate_limit']);
}

$label = $forms[$formName];
$lines = [
    "Ny förfrågan via webbplatsen ($label)",
    '',
    'Namn:          ' . $data['name'],
    'E-post:        ' . $data['email'],
    'Telefon:       ' . ($data['phone'] ?: '–'),
];
if ($formName === 'bokning') {
    $lines[] = 'Tjänst:        ' . $data['projectType'];
    $lines[] = 'Önskat datum:  ' . ($data['preferredDate'] ?: '–');
}
$lines[] = 'Skickad från:  ' . ($data['source'] ?: '–');
$lines[] = 'Samtycke:      ja, ' . date('Y-m-d H:i');
$lines[] = '';
$lines[] = 'Meddelande:';
$lines[] = $data['message'] ?: '–';
$lines[] = '';
$lines[] = '—';
$lines[] = 'Svara på detta mejl så går svaret direkt till kunden.';

$mailer = new SmtpMailer($config['smtp']);
$fromEmail = $config['mail_from'];
$fromName = $config['mail_from_name'] ?? 'EV Byggkonsult';

try {
    $mailer->send(
        $fromEmail,
        $fromName . ' (webbformulär)',
        (array) $config['mail_to'],
        "Ny förfrågan ($label): " . $data['name'],
        implode("\n", $lines),
        ['Reply-To' => $data['email']],
    );
} catch (Throwable $e) {
    error_log('forfragan: notification failed: ' . $e->getMessage());
    respond(502, ['ok' => false, 'error' => 'mail']);
}

// Optional receipt to the customer. Contains no text from the form, so the form
// cannot be abused to send arbitrary content to strangers.
if (!empty($config['send_receipt'])) {
    $receipt = implode("\n", [
        'Hej!',
        '',
        'Tack för din förfrågan till ' . $fromName . '. Vi har tagit emot den och återkommer '
            . ($config['receipt_promise'] ?? 'inom en arbetsdag') . '.',
        '',
        'Har du ritningar eller foton? Svara gärna på det här mejlet och bifoga dem.',
        '',
        'Vänliga hälsningar',
        $fromName,
        $config['receipt_signature'] ?? '',
        '',
        'Du får det här mejlet för att din e-postadress angavs i ett formulär på vår webbplats.',
    ]);
    try {
        $mailer->send(
            $fromEmail,
            $fromName,
            [$data['email']],
            'Vi har tagit emot din förfrågan',
            $receipt,
            ['Reply-To' => $config['reply_to'] ?? $fromEmail, 'Auto-Submitted' => 'auto-replied'],
        );
    } catch (Throwable $e) {
        error_log('forfragan: receipt failed: ' . $e->getMessage());
    }
}

respond(200, ['ok' => true]);
