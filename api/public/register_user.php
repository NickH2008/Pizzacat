<?php
session_start();
header('Content-Type: application/json');

require __DIR__ . '/../../autoloader.php';


$email = trim($_POST['email'] ?? '');
$password = $_POST['password'] ?? '';
$verifyPassword = $_POST['verifyPassword'] ?? '';


if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid email format.'
    ]);
    exit;
}


$user_name = explode('@', $email)[0];
$users = new User();


$registerResponse = $users->register_user($user_name, $email, $password, $verifyPassword);


if (!$registerResponse['success']) {
    echo json_encode($registerResponse);
    exit;
}


$loginResponse = $users->login_user($email, $password);

if ($loginResponse['success']) {

    $_SESSION['user_id'] = $loginResponse['user']['user_id'];
    $_SESSION['user_name'] = $loginResponse['user']['user_name'];
    $_SESSION['email'] = $loginResponse['user']['email'];
    $_SESSION['user_role'] = $loginResponse['user']['role'];

    unset($loginResponse['user']);
}


echo json_encode($loginResponse);
exit;
