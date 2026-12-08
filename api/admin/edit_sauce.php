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

    $sauce_id = $_POST['sauce_id'] ?? null;
    $newName = $_POST['sauce_name'] ?? null;
    $price = $_POST['price'] ?? null;

    if (!empty($sauce_id) && $newName !== null && $price !== null) {

        $ingredients = new Ingredients();


        $oldData = $ingredients->get_sauce_by_id($sauce_id);
        if (is_array($oldData) && isset($oldData[0])) {
            $oldData = $oldData[0];
        }

        $oldName = $oldData['sauce_name'] ?? null;

        if (!$oldName) {
            echo json_encode(["success" => false, "message" => "Old sauce not found."]);
            exit;
        }


        $data = [
            "sauce_name" => $newName,
            "price" => $price
        ];

        $success = $ingredients->edit_sauce($sauce_id, $data);


        if ($success && $oldName !== $newName) {
            $baseDir = __DIR__ . '/../../public/Assets/customizePizza/';
            $extensions = ['png', 'jpg', 'jpeg', 'webp'];


            $safeOld = strtolower($oldName);
            $safeNew = strtolower($newName);

            foreach ($extensions as $ext) {
                $oldImg = $baseDir . $safeOld . '.' . $ext;
                $newImg = $baseDir . $safeNew . '.' . $ext;

                if (file_exists($oldImg)) {
                    if (!rename($oldImg, $newImg)) {
                        echo json_encode([
                            "success" => false,
                            "message" => "Failed to rename image file."
                        ]);
                        exit;
                    }
                    break;
                }
            }
        }

        echo json_encode([
            "success" => true,
            "message" => "Sauce edited successfully."
        ]);

    } else {
        echo json_encode([
            "success" => false,
            "message" => "Invalid input."
        ]);
    }
} else {
    echo json_encode([
        "success" => false,
        "message" => "Invalid request method. Use POST."
    ]);
}
