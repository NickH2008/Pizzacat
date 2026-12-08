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

    $data["pizza_id"] = $_POST['pizza_id'];
    $data["pizza_name"] = $_POST['pizza_name'];
    $data["pizza_info"] = $_POST['pizza_info'];
    $data["price"] = $_POST['price'];


    if (!empty( $data["pizza_id"])) {

        $pizzas=new Pizza();
        $pizza=$pizzas->edit_pizza($data);
        if ($pizza) {
            echo json_encode([
                "success" => true,
                "message" => "edit successfully."
            ]);
        } else {
            echo json_encode([
                "success" => false,
                "message" => "something wrong  $data"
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
