<?php

session_start();
header('Content-Type: application/json');

require __DIR__ . '/../../autoloader.php';


$locations = new Location();
$location = $locations->get_all_locations();

echo json_encode([
    "success" => true,
    "locations" => $location
]);