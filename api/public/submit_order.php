<?php
session_start();
require __DIR__ . '/../../autoloader.php';
$user_id = $_SESSION['user_id'] ?? null;
if (!$user_id) {
    echo json_encode([
        "success" => false,
        "error" => "User not authenticated."
    ]);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] === 'POST') {


    $orders = new Orders();
    // Sanitize and validate POST data
    $owner_name = htmlspecialchars(trim($_POST['owner_name'] ?? ''), ENT_QUOTES, 'UTF-8');
    $owner_email = filter_var(trim($_POST['owner_email'] ?? ''), FILTER_SANITIZE_EMAIL);
    $owner_adress = htmlspecialchars(trim($_POST['owner_adress'] ?? ''), ENT_QUOTES, 'UTF-8');
    $owner_postcode = htmlspecialchars(trim($_POST['owner_postcode'] ?? ''), ENT_QUOTES, 'UTF-8');
    $dealType = htmlspecialchars(trim($_POST['dealType'] ?? ''), ENT_QUOTES, 'UTF-8');
    $status = htmlspecialchars($_POST['status'] ?? '', ENT_QUOTES, 'UTF-8');
    $restaurant_id = 1;
    $total_price = 0.0;

    // Validate email
    if (!filter_var($owner_email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(["success" => false, "message" => "Invalid email address."]);
        exit;
    }

    $carts = $_SESSION['cart'];
    if (!isset($carts) || empty($carts)) {
        echo json_encode(["success" => false, "message" => "Cart is empty."]);
        exit;
    }
    $discounts = $orders->get_all_discount();

//    $user_id = $_SESSION['user_id'] ?? null;

    if (!$user_id) {
        echo json_encode(["success" => false, "message" => "User not logged in."]);
        exit;
    }
    foreach ($carts as $pizza) {
        foreach ($discounts as $discount) {
            if ($discount['pizza_id'] == $pizza['pizza_id']) {
                $pizza['price'] =($pizza['price'] * $discount['discount']);
            }
        }
        $total_price += $pizza['price'] * $pizza['amount'];
    }
    if ($owner_name && $owner_email && $owner_adress && $owner_postcode && $dealType) {


        $data = [
            'restaurant_id' => $restaurant_id,
            'total_price' => $total_price,
            'status' => $status,
            'owner_name' => $owner_name,
            'owner_adress' => $owner_adress,
            'owner_postcode' => $owner_postcode,
            'owner_email' => $owner_email,
            'dealType' => $dealType
        ];

        $order = $orders->add_order($data);
        if ($order) {
            $allAdded = true; // Flag to track if all pizzas were added successfully

            foreach ($carts as $pizza) {
                $pizza_id = $pizza['pizza_id'];
                $amount = $pizza['amount'];

                $added = $orders->add_order_pizza($order, $pizza_id, $amount);
                if (!$added) {
                    $allAdded = false;
                    break; // stop adding if one fails, or remove break if you want to try all
                }
            }

            if ($allAdded) {
                $linked = $orders->user_order($user_id, $order);
                if ($linked) {
                    echo json_encode(["success" => true, "message" => "Order placed successfully."]);
                } else {
                    echo json_encode(["success" => false, "message" => "Order failed to link with user."]);
                }
            } else {
                echo json_encode(["success" => false, "message" => "Failed to add all pizzas to order."]);
            }

        } else {
            echo json_encode(["success" => false, "message" => "Failed to save order."]);
        }

    } else {
        echo json_encode(["success" => false, "message" => "Please fill in all fields."]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Failed request method."]);
}
