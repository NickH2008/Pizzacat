<?php
require_once __DIR__ . '/autoloader.php';
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

ini_set('display_errors', 0);
error_reporting(0);


$basePath = '/pizzacat';


$request = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);


if (strpos($request, $basePath) === 0) {
    $request = substr($request, strlen($basePath));
}


$request = rtrim($request, '/');
if ($request === '') $request = '/';

if (strpos($request, '/pizzacat/api/') === 0) {
    $path = __DIR__ . $request;
    if (file_exists($path)) {
        require $path;
        exit;
    } else {
        http_response_code(404);
        header('Content-Type: application/json');
        echo json_encode(['error' => 'API not found']);
        exit;
    }
}


$router = new Router();


$router->get('/admin/login', fn() => require __DIR__ .'/admin/admin_login.php');
$router->get('/admin', fn() => require __DIR__ . '/admin/admin_login.php');
$router->get('/admin/pizzas', fn() => require __DIR__ .'/admin/admin_pizzas.php');
$router->get('/admin/pizzaEdit', fn() => require __DIR__ .'/admin/pizza_edit.php');
$router->get('/admin/earning', fn() => require __DIR__ .'/admin/earning.php');
$router->get('/admin/orders', fn() => require __DIR__ .'/admin/admin_orders.php');
$router->get('/admin/users', fn() => require __DIR__ .'/admin/admin_users.php');
$router->get('/admin/adminSettings', fn() => require __DIR__ .'/admin/admin_settings.php');
$router->get('/admin/addPizza', fn() => require __DIR__ .'/admin/admin_add_pizza.php');
$router->get('/admin/editIngredient', fn() => require __DIR__ .'/admin/admin_edit_ingredient.php');
$router->get('/admin/logout', fn() => require __DIR__ .'/admin/logout.php');
$router->get('/admin/userDetails/{id}', function($id) {
    $_GET['id'] = $id;
    require __DIR__ .'/admin/admin_user_details.php';
});


$router->get('/', fn() => require './public/index.php');
$router->get('/index', fn() => require './public/index.php');
$router->get('/pizzas', fn() => require './public/pizzas.php');
$router->get('/userPage', fn() => require './public/user_page.php');
$router->get('/logout', fn() => require './public/logout.php');
$router->get('/contactUs', fn() => require './public/contactUs.php');
$router->get('/payment', fn() => require './public/payment.php');
$router->get('/locations', fn() => require './public/locations.php');
$router->get('/customizePizza', fn() => require './public/customizePizza.php');
$router->get('/sollicitatie', fn() => require './public/sollicitatie.php');
$router->get('/login', fn() => require './public/login.php');
$router->get('/signup', fn() => require './public/signup.php');
$router->get('/aboutUs', fn() => require './public/aboutUs.php');
$router->get('/test', fn() => require './public/test.php');


$router->dispatch();
