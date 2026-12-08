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

    $data['sauce_name'] = isset($_POST['sauce_name'])
        ? strtolower(preg_replace('/\s+/', '_', $_POST['sauce_name']))
        : '';
    $data['sauce_price'] = $_POST['sauce_price'] ?? '';

    // Handle image upload
    $imageUploadSuccess = false;
    $uploadedImagePath = '';

    if (isset($_FILES['sauce_image']) && $_FILES['sauce_image']['error'] === 0) {
        $targetDir = __DIR__ . '/../../public/Assets/customizePizza/';
        if (!is_dir($targetDir)) {
            mkdir($targetDir, 0755, true);
        }

        $fileTmpPath = $_FILES['sauce_image']['tmp_name'];
        $fileName = basename($_FILES['sauce_image']['name']);
        $fileExt = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
        $allowedExts = ['jpg', 'jpeg', 'png', 'gif', 'webp'];

        if (in_array($fileExt, $allowedExts)) {
            // Clean and use the sauce name as the filename
            $safeSauceName = preg_replace('/[^a-z0-9_]/', '', strtolower($data['sauce_name']));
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


    // Validate input and insert into database
    if (!empty($data['sauce_name']) && is_numeric($data['sauce_price'])&& $imageUploadSuccess) {

        $ingredientClass = new Ingredients();
        $ingredients = $ingredientClass->add_sauce($data);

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
