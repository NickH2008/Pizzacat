<?php
session_start();
header('Content-Type: application/json');
$user_id = $_SESSION['user_id'] ?? null;
if (!$user_id) {
    echo json_encode([
        "success" => false,
        "error" => "User not authenticated."
    ]);
    exit;
}
if (!isset($_POST['pizza_id'])) {
    echo json_encode(['success' => false, 'error' => 'Missing pizza ID']);
    exit;
}

$pizzaId = (int)$_POST['pizza_id'];
if ($pizzaId <= 0) {
    echo json_encode(['success' => false, 'error' => 'Invalid pizza ID']);
    exit;
}

if (!isset($_SESSION['cart'])) {
    echo json_encode(['success' => false, 'error' => 'Cart is empty']);
    exit;
}

$found = false;

foreach ($_SESSION['cart'] as $index => $pizza) {
    if (isset($pizza['pizza_id']) && $pizza['pizza_id'] == $pizzaId) {
        unset($_SESSION['cart'][$index]);
        $_SESSION['cart'] = array_values($_SESSION['cart']);
        $found = true;
        break;
    }
}

if ($found) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'error' => 'Pizza not found in cart']);
}
