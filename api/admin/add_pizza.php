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

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["success" => false, "message" => "Invalid request method. Use POST."]);
    exit;
}

$data = [];
$data['pizza_name'] = $_POST['pizza_name'];
$data['pizza_info'] = $_POST['pizza_info'] ?? '';
$data['pizza_size'] = $_POST['pizza_size'] ?? '';
$data['pizza_sauce'] = $_POST['pizza_sauce'] ?? '';
$data['pizza_price'] = $_POST['pizza_price'] ?? '';
$data['category'] = '';
$data['pizza_creator_id'] = $_SESSION['user_id'] ?? null;

//$data['ingredients']=$_POST['ingredients'];

$data['type'] = 'standard';

$nonVeganIds = [1,2];
$nonVegeterianIds = [1];
$vegan = true;
$vegetarian = true;


// Handle ingredients (JSON strings with name & amount)
$data['ingredients'] = [];
foreach ($_POST['ingredients'] as $ingredient) {
    $ingredientId = $ingredient['ingredient_id'];
    $amount = $ingredient['amount'];

    if (in_array($ingredientId, $nonVeganIds)) {
        $vegan = false;
    }
    if (in_array($ingredientId, $nonVegeterianIds)) {
        $vegetarian = false;
    }

    if ($ingredient)
    $data['ingredients'][] = [
        'ingredient_id' => $ingredientId,
        'amount' => $amount
    ];
}

if ($vegan){
    $data['category'] = 'vegan';
} elseif ($vegetarian) {
    $data['category'] = 'vegetarian';
} else {
    $data['category'] = 'standard';
}



// Upload pizza image
$imageUploadSuccess = false;
$uploadedImagePath = '';

if (isset($_FILES['pizza_image']) && $_FILES['pizza_image']['error'] === 0) {
    $targetDir = __DIR__ . '/../../public/Assets/pizzas/';
    if (!is_dir($targetDir)) {
        mkdir($targetDir, 0755, true);
    }

    $fileTmpPath = $_FILES['pizza_image']['tmp_name'];
    $fileName = basename($_FILES['pizza_image']['name']);
    $fileExt = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
    $allowedExts = ['jpg', 'jpeg', 'png', 'gif', 'webp'];

    if (in_array($fileExt, $allowedExts)) {
        $safePizzaName = preg_replace('/[^a-z0-9_]/', '', strtolower($data['pizza_name']));
        $newFileName = $safePizzaName . '_' . uniqid() . '.' . $fileExt;
        $destination = $targetDir . $newFileName;

        if (move_uploaded_file($fileTmpPath, $destination)) {
            $imageUploadSuccess = true;
            $uploadedImagePath = $newFileName;
            $data['pizza_image'] = $uploadedImagePath;
        } else {
            echo json_encode(["success" => false, "message" => "Failed to move uploaded image."]);
            exit;
        }
    } else {
        echo json_encode(["success" => false, "message" => "Invalid image file type."]);
        exit;
    }
}

// Final validation
if (
    !empty($data['pizza_name']) &&
    !empty($data['pizza_size']) &&
    !empty($data['pizza_sauce']) &&
    !empty($data['pizza_price']) &&
    !empty($data['category']) &&
    $imageUploadSuccess &&
    !empty($data['ingredients']) &&
    $data['pizza_creator_id']
) {
    $pizzaClass = new Pizza();
    $pizzaId = $pizzaClass->add_pizza($data);

    if ($pizzaId) {
        // Add ingredients
        $result = $pizzaClass->add_ingredients_to_pizza($pizzaId, $data['ingredients']);

        echo json_encode([
            "success" => true,
            "message" => "Pizza '{$data['pizza_name']}' added successfully!",
            "image" => $uploadedImagePath
        ]);
    } else {

        echo json_encode(["success" => false, "message" => "Failed to add pizza."]);
    }
} else {
    echo json_encode([ $data]);
}
