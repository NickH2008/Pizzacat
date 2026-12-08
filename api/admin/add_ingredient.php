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

    $data['ingredient_name'] = isset($_POST['ingredient_name'])
        ? strtolower(preg_replace('/\s+/', '_', $_POST['ingredient_name']))
        : '';
    $data['ingredient_price'] = $_POST['ingredient_price'] ?? '';

    // Handle image upload
    $imageUploadSuccess = false;
    $iconUploadSuccess = false;
    $uploadedImagePath = '';

    if (isset($_FILES['ingredient_image']) && $_FILES['ingredient_image']['error'] === 0) {
        $targetDir = __DIR__ . '/../../public/Assets/customizePizza/';
        if (!is_dir($targetDir)) {
            mkdir($targetDir, 0755, true);
        }

        $fileTmpPath = $_FILES['ingredient_image']['tmp_name'];
        $fileName = basename($_FILES['ingredient_image']['name']);
        $fileExt = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
        $allowedExts = ['png'];

        if (in_array($fileExt, $allowedExts)) {
            // Clean and use the sauce name as the filename
            $safeSauceName = preg_replace('/[^a-z0-9_]/', '', strtolower($data['ingredient_name']));
            $newFileName = $safeSauceName . '.' . $fileExt;
            $destination = $targetDir . $newFileName;

            // Optional: delete existing file with the same name to overwrite
            if (file_exists($destination)) {
                unlink($destination);
            }

            if (move_uploaded_file($fileTmpPath, $destination)) {
                $imageUploadSuccess = true;
                // Save relative path
                $uploadedImagePath = 'Assets/customizePizza/' . $newFileName;

            } else {
                echo json_encode(["success" => false, "message" => "Failed to move uploaded image."]);
                exit;
            }
        } else {
            echo json_encode(["success" => false, "message" => "Invalid image file type."]);
            exit;
        }
    }
    if (isset($_FILES['ingredient_icon']) && $_FILES['ingredient_icon']['error'] === 0) {
        $targetDir = __DIR__ . '/../../public/Assets/customizePizza/';
        if (!is_dir($targetDir)) {
            mkdir($targetDir, 0755, true);
        }

        $fileTmpPath = $_FILES['ingredient_icon']['tmp_name'];
        $fileName = basename($_FILES['ingredient_icon']['name']);
        $fileExt = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
        $allowedExts = ['jpg', 'jpeg', 'png', 'gif', 'webp'];

        if (in_array($fileExt, $allowedExts)) {
            // Clean and use the sauce name as the filename
            $safeSauceName = preg_replace('/[^a-z0-9_]/', '', strtolower($data['ingredient_name']));
            $newIconFileName = $safeSauceName . '_icon.' . $fileExt; // for icon
            $destination = $targetDir . $newIconFileName;

            // Optional: delete existing file with the same name to overwrite
            if (file_exists($destination)) {
                unlink($destination);
            }

            if (move_uploaded_file($fileTmpPath, $destination)) {
                $iconUploadSuccess = true;
                // Save relative path
                $uploadedImagePath = 'Assets/customizePizza/' . $newIconFileName;

            } else {
                echo json_encode(["success" => false, "message" => "Failed to move uploaded image."]);
                exit;
            }
        } else {
            echo json_encode(["success" => false, "message" => "Invalid image file type."]);
            exit;
        }
    }


    // Validate input and insert into database
    if (!empty($data['ingredient_name']) && is_numeric($data['ingredient_price'])&& $imageUploadSuccess &&$iconUploadSuccess) {

        $ingredientClass = new Ingredients();
        $ingredients = $ingredientClass->add_ingredient($data);

        if (!empty($ingredients)) {
            echo json_encode([
                "success" => true,
                "message" => "Sauce '{$data['sauce_name']}' with price €{$data['sauce_price']} added successfully.",
                "image" => $uploadedImagePath
            ]);
        } else {
            echo json_encode(["success" => false, "message" => "Something went wrong while adding the sauce."]);
        }
    } else {
        echo json_encode(["success" => false, "message" => "Invalid input: name or price."]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Invalid request method. Use POST."]);
}
