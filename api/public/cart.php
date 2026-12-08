<?php

session_start();
header('Content-Type: application/json'); // Set the content type to JSON

$user_id = $_SESSION['user_id'] ?? null;
if (!$user_id) {
    echo json_encode([
        "success" => false,
        "error" => "User not authenticated."
    ]);
    exit;
}
$action = $_POST['action'] ?? ''; // Get the action from the POST request
$pizza = $_POST['pizza'] ?? null; // Get the pizza data from the POST request

if (!isset($_SESSION['cart'])) { // Initialize the cart if it doesn't exist
    $_SESSION['cart'] = []; // Create an empty cart session variable
}

switch ($action) {
    case 'add':
        if ($pizza) {
            $_SESSION['cart'][] = $pizza;
        }
        echo json_encode(['success' => true, 'count' => count($_SESSION['cart'])]);
        break;
    case 'count':
        echo json_encode(['success' => true, 'count' => count($_SESSION['cart'])]);
        break;
    default:
        echo json_encode(['success' => false, 'error' => 'Invalid action']);
}