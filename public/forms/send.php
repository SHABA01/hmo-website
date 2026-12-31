<?php
/*
 * Sunbird Health website – form handler (contact enquiry and "Get cover" enrolment request).
 * Runs on the cPanel hosting (PHP). It emails each submission and sends the visitor to a thank-you page.
 *
 * TO CHANGE WHERE MESSAGES GO: edit the addresses in $recipients below, then upload this file again.
 * Messages are sent "from" the website's own domain; the visitor's email is set as Reply-To,
 * so pressing Reply in your mailbox answers the visitor directly.
 */

$recipients = [
  'contact'   => 'clients@example.com',      // Contact page enquiries
  'enrolment' => 'underwriting@example.com', // "Get cover" requests
];
$fromAddress = 'website@example.com';
$siteName    = 'Sunbird Health website';
date_default_timezone_set('Africa/Lagos');

// ---------------------------------------------------------------------------

function back($path) { header('Location: ' . $path, true, 303); exit; }
function field($name, $max = 500) {
  $v = isset($_POST[$name]) ? (is_array($_POST[$name]) ? implode(', ', $_POST[$name]) : $_POST[$name]) : '';
  $v = trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v));
  return mb_substr($v, 0, $max);
}
function oneLine($v) { return trim(str_replace(["\r", "\n"], ' ', $v)); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') back('/');

$form = field('form', 20);
if (!isset($recipients[$form])) back('/');
$returnTo = $form === 'enrolment' ? '/get-cover/' : '/contact/';

// Spam checks: a hidden field people never fill in, and a minimum time on the page.
if (field('website') !== '') back('/thank-you/');
$started = (int) field('started', 20);
if ($started > 0 && (time() - (int) ($started / 1000)) < 3) back($returnTo . '?error=1#form');

$name  = oneLine(field('name', 120));
$email = oneLine(field('email', 160));
$phone = oneLine(field('phone', 40));
if ($name === '' || $phone === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) back($returnTo . '?error=1#form');

if ($form === 'contact') {
  $topic   = oneLine(field('topic', 60));
  $subject = 'Website enquiry: ' . ($topic !== '' ? $topic : 'General') . ' – ' . $name;
  $lines = [
    'Name'          => $name,
    'Email'         => $email,
    'Phone'         => $phone,
    'Policy number' => oneLine(field('policy', 60)),
    'Topic'         => $topic,
    'Message'       => "\n" . field('message', 5000),
  ];
} else {
  $org     = oneLine(field('organisation', 160));
  if ($org === '') back($returnTo . '?error=1#form');
  $subject = 'Request for cover: ' . $org;
  $lines = [
    'Organisation'     => $org,
    'Contact person'   => $name,
    'Job title'        => oneLine(field('role', 120)),
    'Email'            => $email,
    'Phone'            => $phone,
    'State'            => oneLine(field('state', 60)),
    'Number of staff'  => oneLine(field('staff', 40)),
    'Cover wanted'     => oneLine(field('cover', 60)),
    'Plans of interest'=> oneLine(field('plans', 200)),
    'Message'          => "\n" . field('message', 5000),
  ];
}

$body = "New submission from the {$siteName}\n\n";
foreach ($lines as $label => $value) {
  if (trim($value) === '') continue;
  $body .= $label . ': ' . $value . "\n";
}
$body .= "\nSent: " . date('j F Y, g:ia') . ' (Lagos time)' . "\n";

$headers = [
  'From: ' . $siteName . ' <' . $fromAddress . '>',
  'Reply-To: "' . str_replace(['"', '<', '>', ',', ';', ':', '\\'], '', $name) . '" <' . $email . '>',
  'Content-Type: text/plain; charset=UTF-8',
  'X-Mailer: PHP/' . phpversion(),
];
$ok = mail($recipients[$form], '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers), '-f' . $fromAddress);

back($ok ? '/thank-you/?form=' . $form : $returnTo . '?error=2#form');
