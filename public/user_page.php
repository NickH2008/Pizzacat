<?php
session_start();

if (!isset($_SESSION['user_id'])) {
    header('Location: /pizzacat/login');
    exit;
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>User</title>
    <link rel="icon" href="./public/Assets/pizza-logo.png" type="image/png">
    <link rel="stylesheet" href="/pizzacat/public/css/main.css">
    <link rel="stylesheet" href="/pizzacat/public/css/header.css">
    <link rel="stylesheet" href="/pizzacat/public/css/footer.css">
    <link rel="stylesheet" href="/pizzacat/public/css/userPage.css">
</head>

<body>
<?php include __DIR__ . '/../view/partials/header.php'; ?>

<main>
    <h1 id="userName"></h1>
    <h2 id="changeInfoBtn">Change Info</h2>
    <h2 id="changePasswordBtn">Change Password</h2>
    <p id="userId"></p>
    <p id="userAddress"></p>
    <p id="userPostCode"></p>
    <div id="user-pizzas-container">
    </div>
    <div class="orders-container">
    </div>

    <div class="modal" id="infoModal">
        <div class="modal-content">
            <span class="close-btn" id="closeInfoModal">&times;</span>

            <h2 class="modal-title" >Change Info</h2>
            <div class="modal-underline"></div>
            <form id="changeInfoForm">
                <input type="text" placeholder="name" name="name" required>
                <input type="text" placeholder="address" name="address" required>
                <input type="text" placeholder="postcode" name="postcode" required>
                <button type="submit" class="modal-change-btn">Change</button>
            </form>
        </div>
    </div>

    <div id="passwordModal" class="modal">
        <div class="modal-content">
            <span class="close-btn" id="closeModal">&times;</span>
            <h2 class="modal-title">Change Password</h2>
            <div class="modal-underline"></div>
            <form id="changePasswordForm">
                <input type="password" placeholder="Old password" name="old_password" required>
                <input type="password" placeholder="New password" name="new_password" required>
                <input type="password" placeholder="Confirm new password" name="confirm_new_password" required>
                <button type="submit" class="modal-change-btn">Change</button>
            </form>
            <form id="changeEmailForm">
                <h2 class="modal-title">Change email</h2>
                <div class="modal-underline"></div>
                <input type="password" placeholder="Old email" name="old_password" required>
                <input type="password" placeholder="New email" name="new_password" required>
                <button type="submit" class="modal-change-btn">Change</button>
            </form>
        </div>
    </div>
</main>
<script src="./public/js/userPage.js"></script>

<?php include __DIR__ . '/../view/partials/footer.php'; ?>
</body>

</html>