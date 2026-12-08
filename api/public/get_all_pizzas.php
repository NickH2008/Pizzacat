<?php
session_start();
header('Content-Type: application/json');

require __DIR__ . '/../../autoloader.php';

$pizzas = new Pizza();
$pizza = $pizzas->get_all_standart_pizzas();

echo json_encode([
    "success" => true,
    "pizzas" => $pizza
]);