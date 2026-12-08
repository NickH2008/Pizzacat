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

    $size_id = $_POST['size_id'];
    $data["price"] = $_POST['price'];
    $data["size"] = $_POST['size'];

    if (!empty($size_id)) {

        $ingredients = new Ingredients();
        $size = $ingredients->edit_size($size_id, $data);
        if ($size) {
            echo json_encode([
                "success" => true,
                "message" => "edit successfully."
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
            "message" => "Invalid input.
            "
        ]);
    }
} else {
    echo json_encode([
        "success" => false,
        "message" => "Invalid request method. Use POST."
    ]);
}
