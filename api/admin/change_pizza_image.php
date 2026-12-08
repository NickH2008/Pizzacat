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

    if (empty($_POST['pizza_id'])) {
        echo json_encode(["success" => false, "message" => "Missing pizza ID."]);
        exit;
    }

    $pizzaId = (int) $_POST['pizza_id'];
    $pizzas = new Pizza();
    $pizza = $pizzas->get_pizza_with_ingredients($pizzaId);

    if (!$pizza || empty($pizza['pizza_image'])) {
        echo json_encode(["success" => false, "message" => "Pizza not found or image not set."]);
        exit;
    }

    $oldFileName = $pizza['pizza_image']; //  mango_685a4ef013278.png
    $targetDir = __DIR__ . '/../../public/Assets/Pizzas/';
    $oldFilePath = $targetDir . $oldFileName;

    $fileTmpPath = $_FILES['image']['tmp_name'];
    $fileExt = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
    $allowedExts = ['jpg', 'jpeg', 'png', 'webp'];

    if (!in_array($fileExt, $allowedExts)) {
        echo json_encode(["success" => false, "message" => "Invalid image file type."]);
        exit;
    }


    if (file_exists($oldFilePath)) {
        unlink($oldFilePath);
    }

    $baseName = pathinfo($oldFileName, PATHINFO_FILENAME);
    $pureName = explode('_', $baseName)[0];
    $unique = bin2hex(random_bytes(6));
    $newFileName = $pureName . '_' . $unique . '.' . $fileExt;
    $newFullPath = $targetDir . $newFileName;


    if (move_uploaded_file($fileTmpPath, $newFullPath)) {

        $pizzas->edit_pizza_image($pizzaId, $newFileName);

        echo json_encode([
            "success" => true,
            "message" => "Pizza image updated successfully.",
            "filename" => $newFileName
        ]);
    } else {
        echo json_encode(["success" => false, "message" => "Failed to move uploaded file."]);
    }

} else {
    echo json_encode(["success" => false, "message" => "No image uploaded or bad request."]);
}
