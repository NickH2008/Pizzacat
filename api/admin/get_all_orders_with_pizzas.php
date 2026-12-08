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

$orders = new Orders();
$order = $orders->get_all_orders_with_pizzas();

echo json_encode([
    "success" => true,
    "orders" => $order
]);
