<?php
session_start();

ini_set('display_errors', 0);
ini_set('log_errors', 1);
error_reporting(E_ALL);

require __DIR__ . '/../../autoloader.php';

$email = $_POST['email'] ?? '';
$password = $_POST['password'] ?? '';

$userClass = new User();
$response = $userClass->login_user($email, $password);

if ($response['success']) {

    $_SESSION['user_id'] = $response['user']['user_id'];
    $_SESSION['user_name'] = $response['user']['user_name'];
    $_SESSION['email'] = $response['user']['email'];
    $_SESSION['user_role'] = $response['user']['role'];
    unset($response['user']);

}

header('Content-Type: application/json');
echo json_encode($response);
