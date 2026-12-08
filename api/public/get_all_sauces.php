<?php
session_start();
header('Content-Type: application/json');

require __DIR__ . '/../../autoloader.php';


$ingredients = new Ingredients();
$sauces = $ingredients->get_all_sauces();

echo json_encode([
    "success" => true,
    "sauces" => $sauces
]);
