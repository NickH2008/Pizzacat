<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Orders</title>
    <link rel="icon" href="Assets/pizza-logo-admin.png" type="image/png">
    <link rel="stylesheet" href="css/admin_main.css">
    <link rel="stylesheet" href="css/admin_header.css">
    <link rel="stylesheet" href="css/admin_footer.css">
    <link rel="stylesheet" href="css/admin_orders.css">
</head>

<body>
<?php include __DIR__ . '/../view/partials/admin_header.php'; ?>
<main>
    <form action="search.php" method="GET">
        <input type="text" placeholder="Search orders..." oninput="get_data(this.value)" />
    </form>
    <h1>Orders</h1>
    <div class="orders-container">



    </div>

</main>

<script src="js/admin_orders.js"></script>
<?php include __DIR__ . '/../view/partials/admin_footer.php'; ?>
</body>

</html>