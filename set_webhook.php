<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

$token = isset($input['token']) ? $input['token'] : null;
$webhookUrl = isset($input['url']) ? $input['url'] : null;

if (!$token || !$webhookUrl) {
    echo json_encode(['ok' => false, 'description' => 'Missing token or URL']);
    exit;
}

// Telegram API Endpoint
$apiHost = "https://api.telegram.org";
$apiUrl = "$apiHost/bot$token/setWebhook?url=" . urlencode($webhookUrl);

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $apiUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

if (curl_errno($ch)) {
    echo json_encode(['ok' => false, 'description' => 'Curl error: ' . curl_error($ch)]);
} else {
    echo $response;
}

curl_close($ch);
?>
