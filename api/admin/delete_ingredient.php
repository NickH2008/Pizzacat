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

    $ingredient_id = $_POST['ingredient_id'];


    if (!empty($ingredient_id)) {

        $ingredients = new Ingredients();
        $ingredient = $ingredients->delete_ingredient($ingredient_id);
        if ($ingredient) {
            echo json_encode([
                "success" => true,
                "message" => "deleted successfully."
            ]);
        } else {
            echo json_encode([
                "success" => false,
                "message" => $ingredient_id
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
