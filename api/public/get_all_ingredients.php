<?php

session_start();
header('Content-Type: application/json');

require __DIR__ . '/../../autoloader.php';



$ingredientClass = new Ingredients();
$ingredients = $ingredientClass->get_all_ingredients();

echo json_encode([
    "success" => true,
    "ingredient" => $ingredients
]);
