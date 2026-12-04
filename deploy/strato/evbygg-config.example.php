<?php
// Template for the form endpoint's settings. Copy it, fill in the real values and upload it to
// Strato as  /_privat/evbygg-config.php  (one level ABOVE the web root folder, not inside it).
// Fallback if that is not possible: upload it as  <webroot>/api/config.php  (.htaccess blocks it).
// NEVER commit the filled-in file.

return [
    // Strato mailbox the site sends from. Strato only accepts the address you log in with as sender.
    'smtp' => [
        'host' => 'smtp.strato.de',
        'port' => 465,
        'secure' => 'ssl',            // 'ssl' (465) or 'starttls' (587)
        'username' => 'info@evbyggkonsulter.se',
        'password' => 'FYLL-I-LÖSENORDET',
    ],
    'mail_from' => 'info@evbyggkonsulter.se',
    'mail_from_name' => 'EV Byggkonsult',

    // Who receives the inquiries (one or more addresses).
    'mail_to' => ['info@evbyggkonsulter.se'],

    // Receipt to the customer ("vi har tagit emot din förfrågan").
    'send_receipt' => true,
    'receipt_promise' => 'inom en arbetsdag',
    'receipt_signature' => '072 406 16 34 · www.evbyggkonsulter.se',
    'reply_to' => 'info@evbyggkonsulter.se',

    // Spam protection: max submissions per IP and hour. Change the salt to any random text.
    'rate_limit_per_hour' => 5,
    'rate_limit_salt' => 'BYT-TILL-SLUMPAD-TEXT',
    // Optional: folder for rate-limit files (default: the server's temp folder).
    // 'rate_limit_dir' => __DIR__ . '/ratelimit',
];
