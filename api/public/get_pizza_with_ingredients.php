<?php


session_start();
header('Content-Type: application/json');

require __DIR__ . '/../../autoloader.php';


$pizza_id = $_GET['pizza_id'];


$pizzas = new Pizza();
$pizza = $pizzas->get_pizza_with_ingredients($pizza_id);
if ($pizza) {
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