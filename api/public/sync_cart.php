<?php
session_start();
header('Content-Type: application/json');
require __DIR__ . '/../../autoloader.php';
$user_id = $_SESSION['user_id'] ?? null;
if (!$user_id) {
    echo json_encode([
        "success" => false,
        "error" => "User not authenticated."
    ]);
    exit;
}
$pizza_id = $_POST['pizza_id'] ?? null;
if (!$pizza_id) {
    echo json_encode(['success' => false, 'message' => 'Pizza ID is required.']);
    exit;
}

$pizzas = new Pizza();
$pizza = $pizzas->get_pizza_with_ingredients($pizza_id);

// Ensure $pizza is an array and not a string
if (!is_array($pizza)) {
    echo json_encode(['success' => false, 'message' => 'Pizza not found or invalid format.']);
    exit;
}

if (!isset($_SESSION['cart'])) {
    $_SESSION['cart'] = [];
}

$found = false;
foreach ($_SESSION['cart'] as &$item) {
    if (isset($item['pizza_id']) && $item['pizza_id'] == $pizza_id) {
        $item['amount'] += 1;
        $found = true;
        break;
    }
}
unset($item);

if (!$found) {
    $_SESSION['cart'][] = [
        'pizza_id' => $pizza_id,
        'pizza_name' => isset($pizza['pizza_name']) ? $pizza['pizza_name'] : '',
        'price' => isset($pizza['price']) ? round((float)$pizza['price'], 2) : 10.00,
        'size_id' => isset($pizza['size_id']) ? $pizza['size_id'] : 1,
        'sauce_id' => isset($pizza['sauce_id']) ? $pizza['sauce_id'] : 1,
        'pizza_image' => isset($pizza['pizza_image']) ? $pizza['pizza_image'] : 'pepperoni_deluxe.jpg',
        'pizza_info' => isset($pizza['pizza_info']) ? $pizza['pizza_info'] : '',
        'type' => isset($pizza['type']) ? $pizza['type'] : 'standard',
        'amount' => 1,
        'ingredients' => (isset($pizza['ingredients']) && is_array($pizza['ingredients'])) ? $pizza['ingredients'] : [],
        'creator_id' => isset($pizza['pizza_creator_id']) ? $pizza['pizza_creator_id'] : 1,
    ];
}

echo json_encode(['success' => true, 'cart' => $_SESSION['cart']]);
