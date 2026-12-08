<?php

session_start();
header('Content-Type: application/json');

require __DIR__ . '/../../autoloader.php';

//$user_id = $_SESSION['user_id'];
$user_id = $_SESSION['user_id'] ?? null;
if (!$user_id) {
    echo json_encode([
        "success" => false,
        "error" => "User not authenticated."
    ]);
    exit;
}
$pizzas = new Pizza();
$pizza = $pizzas->get_user_pizzas($user_id);

echo json_encode([
    "success" => true,
    "pizzas" => $pizza
]);