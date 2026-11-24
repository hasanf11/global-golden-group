<?php
// Contact form endpoint for the Global Golden Group website.
// Sends the enquiry to the headquarters mailbox using the server's mail().
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

const TO_EMAIL = 'headquarter@gggroup.pro';
const FROM_EMAIL = 'website@gggroup.pro';

function respond($ok, $code = 200, $error = null) {
    http_response_code($code);
    echo json_encode($error ? ['ok' => $ok, 'error' => $error] : ['ok' => $ok]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') respond(false, 405, 'method');

// Honeypot: bots fill hidden fields. Pretend success.
if (!empty($_POST['website'])) respond(true);

function field($key, $max) {
    $v = isset($_POST[$key]) ? trim((string) $_POST[$key]) : '';
    $v = str_replace(["\r", "\0"], '', $v);
    return mb_substr($v, 0, $max);
}
function oneLine($s) { return trim(preg_replace('/[\r\n\t]+/', ' ', $s)); }

$name     = oneLine(field('name', 120));
$title    = oneLine(field('title', 120));
$company  = oneLine(field('company', 160));
$phone    = oneLine(field('phone', 40));
$email    = oneLine(field('email', 160));
$interest = oneLine(field('interest', 200));
$message  = field('message', 3000);

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) respond(false, 422, 'validation');

// Simple per-IP rate limit (5 messages / 10 minutes) using the temp dir.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$bucket = sys_get_temp_dir() . '/ggg_contact_' . md5($ip);
$now = time();
$hits = array_filter(@json_decode(@file_get_contents($bucket), true) ?: [], function ($t) use ($now) { return $t > $now - 600; });
if (count($hits) >= 5) respond(false, 429, 'rate');
$hits[] = $now;
@file_put_contents($bucket, json_encode(array_values($hits)));

$subject = 'Website enquiry: ' . ($interest !== '' ? $interest : 'General') . ' — ' . $name;
$body = "New enquiry from gggroup.pro\n\n"
      . "Name:         $name\n"
      . "Job title:    $title\n"
      . "Organization: $company\n"
      . "Email:        $email\n"
      . "Phone:        $phone\n"
      . "Interest:     $interest\n\n"
      . "Message:\n$message\n";

$headers = [
    'From: Global Golden Group Website <' . FROM_EMAIL . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
];

$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$sent = @mail(TO_EMAIL, $encodedSubject, $body, implode("\r\n", $headers), '-f' . FROM_EMAIL);

respond((bool) $sent, $sent ? 200 : 500, $sent ? null : 'mail');
