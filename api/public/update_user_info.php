<?php
session_start();
header('Content-Type: application/json');

require __DIR__ . '/../../autoloader.php';

$user_id = $_SESSION['user_id'] ?? null;
if (!$user_id) {
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit;
}

$name = $_POST['name'] ?? '';
$address = $_POST['address'] ?? '';
$postcode =$_POST['postcode'] ?? '';

if ($name === '' || $address === '' || $postcode === '') {
    echo json_encode(['success' => false, 'message' => 'All fields are required.']);
    exit;
}

try {
    $user = new User();
    $updated = $user->update_user_info($user_id, $name, $address, $postcode);

    if ($updated) {
        echo json_encode(['success' => true, 'message' => 'User info updated successfully.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'No changes were made.']);
    }
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}
