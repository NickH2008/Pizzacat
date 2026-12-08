<?php
session_start();
header('Content-Type: application/json');

require __DIR__ . '/../../autoloader.php';
$user_id = $_SESSION['user_id'] ?? null;
$user_role = $_SESSION['user_role'] ?? null;

// Uncomment this block if you want to enable admin-only access
// if (!$user_id || !$user_role || $user_role !== 'admin') {
//     echo json_encode([
//         "success" => false,
//         "error" => "User not authenticated."
//     ]);
//     exit;
// }

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $pizza_id = isset($_POST['pizza_id']) ? (int)$_POST['pizza_id'] : 0;
    $discount = isset($_POST['discount']) ? (float)$_POST['discount'] : 0.0;
    $discont_name = isset($_POST['discont_name']) ? trim($_POST['discont_name']) : '';
    ;

    if ($pizza_id <= 0) {
        echo json_encode([
            "success" => false,
            "message" => "Invalid pizza ID."
        ]);
        exit;
    }

    if ($discount === false || $discount <= 0) {
        echo json_encode([
            "success" => false,
            "message" => "Invalid discount value."
        ]);
        exit;
    }

    // Proceed with updating discount
    $discounts = new Pizza();
    $discountF = $discounts->edit_pizza_discount($pizza_id, $discount, $discont_name);

    if ($discountF) {
        echo json_encode([
            "success" => true,
            "message" => "Edit successfully."
        ]);
    } else {
        echo json_encode([
            "success" => false,
            "message" => "Something went wrong."
        ]);
    }
} else {
    echo json_encode([
        "success" => false,
        "message" => "Invalid request method. Use POST."
    ]);
}
