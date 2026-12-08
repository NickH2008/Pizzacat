<?php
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

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_FILES['image']) && $_FILES['image']['error'] === 0) {

    if (empty($_POST['sauce_name'])) {
        echo json_encode(["success" => false, "message" => "Missing sauce name."]);
        exit;
    }

    // Clean sauce name to prevent unsafe file names
    $sauce_name = $_POST['sauce_name'];
    $safeSauceName = preg_replace('/[^a-z0-9_]/', '', strtolower($sauce_name));

    $targetDir = __DIR__ . '/../../public/Assets/customizePizza/';
    if (!is_dir($targetDir)) {
        mkdir($targetDir, 0755, true);
    }

    $fileTmpPath = $_FILES['image']['tmp_name'];
    $fileName = basename($_FILES['image']['name']);
    $fileExt = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
    $allowedExts = ['jpg', 'jpeg', 'png', 'webp'];

    if (!in_array($fileExt, $allowedExts)) {
        echo json_encode(["success" => false, "message" => "Invalid image file type."]);
        exit;
    }

    $newFileName = $safeSauceName . '.' . $fileExt;
    $destination = $targetDir . $newFileName;

    // Remove other format versions (prevent duplicate sauce images with different extensions)
    foreach ($allowedExts as $ext) {
        $oldFile = $targetDir . $safeSauceName . '.' . $ext;
        if (file_exists($oldFile)) {
            unlink($oldFile);
        }
    }

    if (move_uploaded_file($fileTmpPath, $destination)) {
        echo json_encode([
            "success" => true,
            "message" => "Image uploaded and replaced successfully.",
            "filename" => $newFileName
        ]);
    } else {
        echo json_encode(["success" => false, "message" => "Failed to move uploaded file."]);
    }

} else {
    echo json_encode(["success" => false, "message" => "No image uploaded or bad request."]);
}
