<?php

session_start();
header('Content-Type: application/json');
require __DIR__ . '/../../autoloader.php';

$user_id = $_SESSION['user_id'] ?? null;
if (!$user_id) {
    echo json_encode([
        "success" => false,
        "message" => "You must login for customize pizza."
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

$data['pizza_creator_id'] = $_SESSION['user_id'] ?? null;

$data['pizza_image'] = "customize.png";

$data['type'] = 'customise';
$data['category'] = '';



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



$IngredientsClass = new Ingredients();
$sizePrice = (float)$IngredientsClass->get_size_price($data['pizza_size']);
$saucePrice = (float)$IngredientsClass->get_sauce_price($data['pizza_sauce']);
$ingredientTotalPrice = 0.0;

foreach ($data['ingredients'] as $ingredient) {
    $ingredientId = $ingredient['ingredient_id'];
    $amount = (float)$ingredient['amount'];
    $ingredientPrice = (float)$IngredientsClass->get_ingredient_price($ingredientId);
    $ingredientTotalPrice = $ingredientTotalPrice + ($ingredientPrice * $amount);
}

$data['pizza_price'] = $sizePrice + $saucePrice + $ingredientTotalPrice;


// Final validation
if (
    !empty($data['pizza_name']) &&
    !empty($data['pizza_size']) &&
    !empty($data['pizza_sauce']) &&
    !empty($data['ingredients']) &&
    !empty($data['pizza_price']) &&
    $data['pizza_creator_id']
) {
    $pizzaClass = new Pizza();
    $pizzaId = $pizzaClass->add_pizza($data);

    if ($pizzaId) {
        // Add ingredients
        $result = $pizzaClass->add_ingredients_to_pizza($pizzaId, $data['ingredients']);

        if ($result) {
            echo json_encode(["success" => true, "message" => "success to add pizza."]);
        }

    } else {

        echo json_encode(["success" => false, "message" => "Failed to add pizza."]);
    }
} else {
    echo json_encode([$data['pizza_price']]);
}
