<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Users</title>
    <link rel="icon" href="Assets/pizza-logo-admin.png" type="image/png">
    <link rel="stylesheet" href="css/admin_main.css">
    <link rel="stylesheet" href="css/admin_header.css">
    <link rel="stylesheet" href="css/admin_footer.css">
    <link rel="stylesheet" href="css/admin_users.css">
</head>

<body>
<?php include __DIR__ . '/../view/partials/admin_header.php'; ?>
<main>
    <form action="search.php" method="GET">
        <input type="text" placeholder="Search users..." oninput="get_data(this.value)" />
    </form>
    <h1>Users</h1>
    <div class="users-container">
    </div>

</main>

<script src="js/admin_users.js"></script>
<?php include __DIR__ . '/../view/partials/admin_footer.php'; ?>
</body>

</html>