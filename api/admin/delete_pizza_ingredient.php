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

    $pizza_id = $_POST['pizza_id'];
    $ingredient_id = $_POST['ingredient_id'];



    if (!empty($pizza_id)) {

        $ingredients = new Ingredients();
        $ingredient = $ingredients->delete_pizza_ingredient($pizza_id, $ingredient_id);
        if ($ingredient) {
            echo json_encode([
                "success" => true,
                "message" => "deleted successfully."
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
