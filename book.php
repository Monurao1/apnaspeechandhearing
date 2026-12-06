<?php
// Appointment form endpoint. Saves every lead to leads/leads.csv and emails it if CLINIC_EMAIL is set.
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');

const CLINIC_EMAIL = ''; // TODO: e.g. 'clinic@apnaspeechandhearing.com'

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo json_encode(['ok' => false]); exit; }

// Honeypot: real people leave this empty
if (!empty($_POST['website'])) { echo json_encode(['ok' => true]); exit; }

$clean = function ($k, $max = 80) {
  $v = isset($_POST[$k]) ? trim((string)$_POST[$k]) : '';
  $v = preg_replace('/[\r\n\t]+/', ' ', $v);
  $v = ltrim($v, "=+-@"); // stop CSV formula injection
  return mb_substr(strip_tags($v), 0, $max);
};
$name = $clean('name');
$phone = preg_replace('/\D/', '', $clean('phone', 20));
$phone = substr($phone, -10);
$city = $clean('city', 40);
$need = $clean('need', 60);
$date = $clean('date', 12);

if ($name === '' || !preg_match('/^[6-9]\d{9}$/', $phone)) {
  http_response_code(422);
  echo json_encode(['ok' => false, 'error' => 'Please enter your name and a valid 10-digit mobile number.']);
  exit;
}

$dir = __DIR__ . '/leads';
if (!is_dir($dir)) { mkdir($dir, 0750, true); file_put_contents("$dir/.htaccess", "Require all denied\nDeny from all\n"); }
$fh = fopen("$dir/leads.csv", 'a');
if ($fh) {
  if (filesize("$dir/leads.csv") === 0) fputcsv($fh, ['time', 'name', 'phone', 'city', 'need', 'preferred_date', 'page']);
  fputcsv($fh, [date('c'), $name, $phone, $city, $need, $date, substr($_SERVER['HTTP_REFERER'] ?? '', 0, 200)]);
  fclose($fh);
}

if (CLINIC_EMAIL !== '') {
  $body = "New appointment request\n\nName: $name\nMobile: $phone\nCity: $city\nNeed: $need\nPreferred date: $date\n";
  @mail(CLINIC_EMAIL, "New booking: $name ($city)", $body, "From: website@apnaspeechandhearing.com");
}

echo json_encode(['ok' => true]);
