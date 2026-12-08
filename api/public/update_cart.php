<?php
session_start();

header('Content-Type: application/json');
$user_id = $_SESSION['user_id'] ?? null;
if (!$user_id) {
    echo json_encode([
        "success" => false,
        "error" => "User not authenticated."
    ]);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'error' => 'Invalid request method']);
    exit;
}

// 读取前端传过来的 JSON 数据
$input = json_decode(file_get_contents('php://input'), true);

// 前端传递的字段应该是 amount（保持和前端字段一致）
if (!isset($input['pizza_id']) || !isset($input['amount'])) {
    echo json_encode(['success' => false, 'error' => 'Missing parameters']);
    exit;
}

$pizzaId = (int)$input['pizza_id'];
$amount = max(1, (int)$input['amount']); // 确保最小为1

if ($pizzaId <= 0) {
    echo json_encode(['success' => false, 'error' => 'Invalid pizza ID']);
    exit;
}

$updated = false;


foreach ($_SESSION['cart'] as &$pizza) {
    if ($pizza['pizza_id'] == $pizzaId) {
        $pizza['amount'] = $amount;
        $updated = true;
        break;
    }
}

if ($updated) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'error' => 'Pizza not found']);
}
