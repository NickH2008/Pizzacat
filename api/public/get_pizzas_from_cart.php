<?php
session_start();
$user_id = $_SESSION['user_id'] ?? null;
if (!$user_id) {
    echo json_encode([
        "success" => false,
        "error" => "User not authenticated."
    ]);
    exit;
}
if (!isset($_SESSION['cart'])) {

    echo json_encode([
        "success" => false,
        "message" => "Your cart is empty."
    ]);
}

header('Content-Type: application/json');
echo json_encode([
    "success" => true,
    "pizzas" => $_SESSION['cart']
]);
