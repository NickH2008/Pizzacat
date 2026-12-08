<?php

session_start();
header('Content-Type: application/json');

require __DIR__ . '/../../autoloader.php';


$user_id = $_SESSION['user_id'] ?? null;
if (!$user_id) {
    echo json_encode([
        "success" => false,
        "error" => "User not authenticated."
    ]);
    exit;
}

$userClass = new User();
$user = $userClass->get_user_by_id($user_id);

if ($user) {
    echo json_encode([
        "success" => true,
        "user" => $user
    ]);

} else {
    echo json_encode([
        "success" => true,
        "user" => "something is wrong"
    ]);
}
