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

$pizzas = new Pizza();
$orders = new Orders();

$discounts = $orders->get_all_discount(); // Assumed to return rows with pizza_id and discount_name
$all_pizzas = $pizzas->get_all_pizzas();

// Map discounts by pizza_id for easy lookup
$discountMap = [];
foreach ($discounts as $discount) {
    $discountMap[$discount['pizza_id']] = $discount['discont_name'];
}

// Add discount_name to pizzas that have one
foreach ($all_pizzas as &$pizza) {
    $pizza_id = $pizza['pizza_id'];
    if (isset($discountMap[$pizza_id])) {
        $pizza['discount_name'] = $discountMap[$pizza_id];
    }
}

echo json_encode([
    "success" => true,
    "pizzas" => $all_pizzas
]);
