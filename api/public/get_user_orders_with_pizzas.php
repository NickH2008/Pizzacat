<?php
session_start();
header('Content-Type: application/json');
$user_id = $_SESSION['user_id'] ?? null;
if (!$user_id) {
    echo json_encode([
        "success" => false,
        "error" => "User not authenticated."
    ]);
    exit;
}
require __DIR__ . '/../../autoloader.php';

// Check if the user is logged in
if (!isset($_SESSION['user_id'])) {
    echo json_encode([
        "success" => false,
        "error" => "User not authenticated."
    ]);
    exit;
}




$ordersClass = new Orders();
$orders = $ordersClass->get_user_orders_with_pizzas($user_id);

if ($orders && is_array($orders)) {
    echo json_encode([
        "success" => true,
        "orders" => $orders
    ]);
} else {
    echo json_encode([
        "success" => true,
        "orders" => []
    ]);
}
