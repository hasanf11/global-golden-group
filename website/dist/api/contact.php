<?php
// Contact + program registration endpoint (cPanel hosting).
// Reached at /api/contact via .htaccess. Emails contact@gggroup.pro, with a copy to jfakih@gggroup.pro.
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

const TO_EMAIL = 'contact@gggroup.pro';
const FROM_EMAIL = 'contact@gggroup.pro';
const CC_EMAIL = 'jfakih@gggroup.pro'; // Dr. Joumana gets a copy of every form

function respond($ok, $code = 200, $error = null) {
    http_response_code($code);
    echo json_encode($error ? ['ok' => $ok, 'error' => $error] : ['ok' => $ok]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') respond(false, 405, 'method');
header('Cache-Control: no-store');

// Reject oversized requests (a real enquiry is a few KB).
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 65536) respond(false, 413, 'size');

// Only accept submissions sent from this website (blocks cross-site form posts).
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
    $host = strtolower(preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? ''));
    $strip = function ($h) { return preg_replace('/^www\./', '', $h); };
    if ($originHost === '' || $strip($originHost) !== $strip($host)) respond(false, 403, 'origin');
}

// Honeypot: bots fill hidden fields. Pretend success.
if (!empty($_POST['website'])) respond(true);

// Bots submit instantly; people take a few seconds to fill the form.
$elapsed = isset($_POST['t']) ? (int) $_POST['t'] : 0;
if ($elapsed > 0 && $elapsed < 1500) respond(true);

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
$country  = oneLine(field('country', 120));
$interest = oneLine(field('interest', 200));
$program  = oneLine(field('program', 120));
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

$kind = $program !== '' ? 'Registration' : 'Website enquiry';
$subject = $kind . ': ' . ($program ?: ($interest ?: 'General')) . ' — ' . $name;
$lines = [
    "New " . strtolower($kind) . " from gggroup.pro", '',
    "Program:       $program",
    "Interest:      $interest",
    "Name:          $name",
    "Job title:     $title",
    "Organization:  $company",
    "Email:         $email",
    "Phone:         $phone",
    "Country/City:  $country",
    '', $program !== '' ? 'Suggested topics:' : 'Message:', $message,
];
$body = implode("\n", array_filter($lines, function ($l) { return !preg_match('/:\s+$/', $l); }));

$headers = [
    'From: Global Golden Group Website <' . FROM_EMAIL . '>',
    'Cc: ' . CC_EMAIL,
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
];

$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$sent = @mail(TO_EMAIL, $encodedSubject, $body, implode("\r\n", $headers), '-f' . FROM_EMAIL);

// Confirmation to the person who filled in the form (English + Arabic).
if ($sent) {
    $about = $program !== '' ? " ($program)" : ($interest !== '' ? " ($interest)" : '');
    $confirm = implode("\n", [
        "Hello $name,", '',
        "Thank you for contacting Global Golden Group. We have received your request$about.",
        'Our team will contact you within one business day.', '',
        'For anything urgent, message us on WhatsApp: +961 3 643 382', '',
        'Global Golden Group', 'https://gggroup.pro', '', '—', '',
        "مرحبًا $name،",
        'شكرًا لتواصلك مع Global Golden Group. وصلنا طلبك وسيتواصل معك فريقنا خلال يوم عمل واحد.',
        'للتواصل السريع عبر واتساب: +961 3 643 382',
    ]);
    $confirmHeaders = [
        'From: Global Golden Group <' . FROM_EMAIL . '>',
        'Reply-To: ' . FROM_EMAIL,
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
    ];
    $confirmSubject = '=?UTF-8?B?' . base64_encode('We received your request — Global Golden Group') . '?=';
    @mail($email, $confirmSubject, $confirm, implode("\r\n", $confirmHeaders), '-f' . FROM_EMAIL);
}

respond((bool) $sent, $sent ? 200 : 500, $sent ? null : 'mail');
