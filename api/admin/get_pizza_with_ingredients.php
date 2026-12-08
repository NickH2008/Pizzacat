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

    $pizza_id = $_POST['pizza_id'] ?? null;



    $pizzas = new Pizza();
    $pizza = $pizzas->get_pizza_with_ingredients($pizza_id);

    echo json_encode([
        "success" => true,
        "pizza" => $pizza
    ]);

} else {
    echo json_encode([
        "success" => true,
        "pizza" => "something is wrong"
    ]);
}