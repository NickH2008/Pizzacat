<?php

session_start();
header('Content-Type: application/json');

require __DIR__ . '/../../autoloader.php';
$user_id = $_SESSION['user_id'] ?? null;
$user_role = $_SESSION['user_role'] ?? null;

if (!$user_id || !$user_role || $user_role !== 'admin') {
    echo json_encode([
        "success" => false,
        "error" => "User not authenticated."
    ]);
    exit;
}


if(count($_POST)>0){
    $search = $_POST["search"];
    $user = new User();
    $result = $user->search_users($search);

    // echo json_encode($result);
    echo json_encode([
        "success" => true,
        "users" => $result
    ]);
}