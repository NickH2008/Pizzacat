<?php

session_start();
header('Content-Type: application/json');

require __DIR__ . '/../../autoloader.php';


$ingredients = new Ingredients();
$size = $ingredients->get_all_size();

echo json_encode([
    "success" => true,
    "size" => $size
]);
