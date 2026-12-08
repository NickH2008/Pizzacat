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
    $newName = $_POST['ingredient_name'];
    $price = $_POST['price'];

    if (!empty($ingredient_id)) {

        // 1. Get old ingredient name (from database)
        $ingredients = new Ingredients();
        $oldData = $ingredients->get_ingredient_by_id($ingredient_id);
        if (is_array($oldData) && isset($oldData[0])) {
            $oldData = $oldData[0];
        }
        $oldName = $oldData['ingredient_name'] ?? null;


        if (!$oldName) {
            echo json_encode(["success" => false, "message" => "Old ingredient not found."]);
            exit;
        }

        // 2. Update DB
        $data = [
            "ingredient_name" => $newName,
            "price" => $price
        ];
        $success = $ingredients->edit_ingredient($ingredient_id, $data);

        // 3. Rename image files if name changed
        if ($success && $oldName !== $newName) {
            $baseDir = __DIR__ . '/../../public/Assets/customizePizza/';
            $extensions = ['png', 'jpg', 'jpeg', 'webp'];

            $safeOld = preg_replace('/[^a-z0-9_]/', '', strtolower($oldName));
            $safeNew = preg_replace('/[^a-z0-9_]/', '', strtolower($newName));


            foreach ($extensions as $ext) {
                $oldImg = $baseDir . $safeOld . '.' . $ext;
                $newImg = $baseDir . $safeNew . '.' . $ext;

                if (file_exists($oldImg)) {
                    rename($oldImg, $newImg);
                }
            }


            foreach ($extensions as $ext) {
                $oldIcon = $baseDir . $safeOld . '_icon.' . $ext;
                $newIcon = $baseDir . $safeNew . '_icon.' . $ext;

                if (file_exists($oldIcon)) {
                    rename($oldIcon, $newIcon);
                }
            }

        }

        echo json_encode([
            "success" => true,
            "message" => "Ingredient edited successfully."
        ]);

    } else {
        echo json_encode([
            "success" => false,
            "message" => "Invalid ingredient ID."
        ]);
    }

} else {
    echo json_encode([
        "success" => false,
        "message" => "Invalid request method. Use POST."
    ]);
}
