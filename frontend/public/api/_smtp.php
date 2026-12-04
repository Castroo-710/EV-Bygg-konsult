<?php
// Minimal SMTP client (AUTH LOGIN, SSL on 465 or STARTTLS on 587). No dependencies,
// so nothing needs to be installed on the web host. Not reachable over HTTP: see .htaccess.

declare(strict_types=1);

final class SmtpMailer
{
    /** @var resource|null */
    private $socket = null;

    /** @param array{host:string,port:int,secure:string,username:string,password:string,timeout?:int} $cfg */
    public function __construct(private array $cfg)
    {
    }

    /**
     * @param string[] $to
     * @param array<string,string> $extraHeaders e.g. ['Reply-To' => 'a@b.se']
     */
    public function send(string $fromEmail, string $fromName, array $to, string $subject, string $body, array $extraHeaders = []): void
    {
        try {
            $this->connect();
            $this->command('MAIL FROM:<' . $fromEmail . '>', 250);
            foreach ($to as $rcpt) {
                $this->command('RCPT TO:<' . $rcpt . '>', [250, 251]);
            }
            $this->command('DATA', 354);
            $message = $this->buildMessage($fromEmail, $fromName, $to, $subject, $body, $extraHeaders);
            // Dot-stuffing: lines starting with "." get an extra "."
            $message = preg_replace('/^\./m', '..', $message);
            $this->write($message . "\r\n.");
            $this->expect(250, 'DATA end');
            $this->command('QUIT', 221);
        } finally {
            if ($this->socket) {
                fclose($this->socket);
                $this->socket = null;
            }
        }
    }

    private function connect(): void
    {
        $secure = $this->cfg['secure'];
        $timeout = $this->cfg['timeout'] ?? 15;
        $scheme = $secure === 'ssl' ? 'ssl://' : 'tcp://';
        $context = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);

        $socket = @stream_socket_client(
            $scheme . $this->cfg['host'] . ':' . $this->cfg['port'],
            $errno,
            $errstr,
            $timeout,
            STREAM_CLIENT_CONNECT,
            $context,
        );
        if (!$socket) {
            throw new RuntimeException("SMTP connect failed: $errstr ($errno)");
        }
        stream_set_timeout($socket, $timeout);
        $this->socket = $socket;

        $this->expect(220);
        $ehloHost = gethostname() ?: 'localhost';
        $this->command('EHLO ' . $ehloHost, 250);

        if ($secure === 'starttls') {
            $this->command('STARTTLS', 220);
            if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                throw new RuntimeException('SMTP STARTTLS failed');
            }
            $this->command('EHLO ' . $ehloHost, 250);
        }

        if ($this->cfg['username'] !== '') {
            $this->command('AUTH LOGIN', 334);
            $this->command(base64_encode($this->cfg['username']), 334, 'AUTH user');
            $this->command(base64_encode($this->cfg['password']), 235, 'AUTH password');
        }
    }

    /** @param string[] $to @param array<string,string> $extraHeaders */
    private function buildMessage(string $fromEmail, string $fromName, array $to, string $subject, string $body, array $extraHeaders): string
    {
        $domain = substr(strrchr($fromEmail, '@') ?: '@localhost', 1);
        $headers = [
            'Date' => date(DATE_RFC2822),
            'From' => self::encodeHeader($fromName) . ' <' . $fromEmail . '>',
            'To' => implode(', ', $to),
            'Subject' => self::encodeHeader($subject),
            'Message-ID' => '<' . bin2hex(random_bytes(16)) . '@' . $domain . '>',
            'MIME-Version' => '1.0',
            'Content-Type' => 'text/plain; charset=UTF-8',
            'Content-Transfer-Encoding' => 'base64',
        ] + $extraHeaders;

        $lines = [];
        foreach ($headers as $name => $value) {
            // Header values must never contain line breaks (header injection).
            $lines[] = $name . ': ' . str_replace(["\r", "\n"], '', $value);
        }
        $normalized = str_replace(["\r\n", "\r"], "\n", $body);
        $encoded = rtrim(chunk_split(base64_encode(str_replace("\n", "\r\n", $normalized)), 76, "\r\n"));

        return implode("\r\n", $lines) . "\r\n\r\n" . $encoded;
    }

    public static function encodeHeader(string $value): string
    {
        $value = str_replace(["\r", "\n"], '', $value);
        return preg_match('/[^\x20-\x7E]/', $value) ? '=?UTF-8?B?' . base64_encode($value) . '?=' : $value;
    }

    /** @param int|int[] $expected */
    private function command(string $line, int|array $expected, ?string $logAs = null): string
    {
        $this->write($line);
        return $this->expect($expected, $logAs ?? strtok($line, ' '));
    }

    private function write(string $data): void
    {
        if (fwrite($this->socket, $data . "\r\n") === false) {
            throw new RuntimeException('SMTP write failed');
        }
    }

    /** @param int|int[] $expected */
    private function expect(int|array $expected, string $context = 'greeting'): string
    {
        $response = '';
        while (($line = fgets($this->socket, 515)) !== false) {
            $response .= $line;
            // Multiline replies use "250-..." until the last line "250 ...".
            if (strlen($line) < 4 || $line[3] !== '-') {
                break;
            }
        }
        $code = (int) substr($response, 0, 3);
        if (!in_array($code, (array) $expected, true)) {
            throw new RuntimeException("SMTP $context failed: " . trim($response));
        }
        return $response;
    }
}
