<?php
header('Content-Type: application/json');
require __DIR__ . '/../../autoloader.php';

$base = $_GET['base'] ?? '';

if (!$base) {
    echo json_encode(['success' => false, 'error' => 'No base provided']);
    exit;
}

$pizza = new Pizza();
$options = $pizza->search_pizza($base);

if ($options) {
    echo json_encode(['success' => true, 'pizzas' => $options]);
} else {
    echo json_encode(['success' => false, 'error' => 'No options found']);
}