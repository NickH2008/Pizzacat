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

    $data['size_name'] = isset($_POST['size_name'])
        ? strtolower(preg_replace('/\s+/', '_', $_POST['size_name']))
        : '';
    $data['size_price'] = $_POST['size_price'] ?? '';



    if (!empty($data['size_name']) && is_numeric($data['size_price'])) {

        $ingredientClass = new Ingredients();
        $ingredients = $ingredientClass->add_size($data);
        if (!empty($ingredients)) {
            echo json_encode([
                "success" => true,
                "message" => "Size '{$data['size_name']}' with price €{$data['size_price']} added successfully."
            ]);
        } else {
            echo json_encode([
                "success" => false,
                "message" => "something wrong  "
            ]);
        }

    } else {
        echo json_encode([
            "success" => false,
            "message" => "Invalid input. Make sure name is not empty and price is a number.
            Size '{$data['size_name']}' with price €{$data['size_price']}
            "
        ]);
    }
} else {
    echo json_encode([
        "success" => false,
        "message" => "Invalid request method. Use POST."
    ]);
}
