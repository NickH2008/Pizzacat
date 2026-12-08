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

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $user_id = $_POST['user_id'];

    $ordersClass = new Orders();
    $orders = $ordersClass->get_user_orders_with_pizzas($user_id);



    echo json_encode([
        "success" => true,
        "orders" => $orders
    ]);

} else {
    echo json_encode([
        "success" => true,
        "orders" => "something is wrong"
    ]);
}
