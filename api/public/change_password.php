<?php
session_start();
header('Content-Type: application/json');

require __DIR__ . '/../../autoloader.php';

$user_id = $_SESSION['user_id'] ?? ""; // 测试用硬编码1
$old_password = $_POST['old_password'] ?? '';
$new_password = $_POST['new_password'] ?? '';
$confirm_new_password = $_POST['confirm_new_password'] ?? '';

if ($user_id){
    $user_id = intval($user_id);
} else {
    echo json_encode(['success' => false, 'message' => 'User not authenticated.']);
    exit;
}

if ($old_password === '' || $new_password === '' || $confirm_new_password === '') {
    echo json_encode(['success' => false, 'message' => 'All fields are required.']);
    exit;
}

if ($new_password !== $confirm_new_password) {
    echo json_encode(['success' => false, 'message' => 'New passwords do not match.']);
    exit;
}

try {
    $user = new User();
    $result = $user->change_password($user_id, $old_password, $new_password);
    echo json_encode($result);
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}
