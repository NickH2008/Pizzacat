<?php
session_start();

ini_set('display_errors', 0);
ini_set('log_errors', 1);
error_reporting(E_ALL);

require __DIR__ . '/../../autoloader.php';

header('Content-Type: application/json');


if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid request method.'
    ]);
    exit;
}


$email = trim($_POST['email'] ?? '');
$password = $_POST['password'] ?? '';

if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        'success' => false,
        'message' => 'Please enter a valid email address.'
    ]);
    exit;
}

if (empty($password)) {
    echo json_encode([
        'success' => false,
        'message' => 'Password must be input.'
    ]);
    exit;
}

try {
    $userClass = new User();
    $response = $userClass->login_user($email, $password);

    if (!$response['success']) {
        echo json_encode([
            'success' => false,
            'message' => $response['message'] ?? 'Login failed.'
        ]);
        exit;
    }

    if ($response['user']['role'] !== 'admin') {
        echo json_encode([
            'success' => false,
            'message' => 'Only admin can log in.'
        ]);
        exit;
    }




    $_SESSION['user_id'] = $response['user']['user_id'];
    $_SESSION['user_name'] = $response['user']['user_name'];
    $_SESSION['email'] = $response['user']['email'];
    $_SESSION['user_role'] = $response['user']['role'];


    unset($response['user']);

    echo json_encode([
        'success' => true,
        'message' => 'Login successful.'
    ]);

} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Server error. Please try again later.'
    ]);
}
