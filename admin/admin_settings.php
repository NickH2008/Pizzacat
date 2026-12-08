<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>User</title>
    <base href="/pizzacat/admin/">
    <link rel="icon" href="Assets/pizza-logo-admin.png" type="image/png">

    <link rel="stylesheet" href="css/admin_main.css">
    <link rel="stylesheet" href="css/admin_header.css">
    <link rel="stylesheet" href="css/admin_footer.css">
    <link rel="stylesheet" href="css/admin_settings.css">


</head>

<body>
<?php include __DIR__ . '/../view/partials/admin_header.php'; ?>
<main>


    <h2 class="modal-title">Change Info</h2>
    <div class="modal-underline"></div>
    <form id="changeInfoForm">
        <input type="text" placeholder="name" name="name" required>
        <input type="text" placeholder="address" name="address" required>
        <input type="text" placeholder="postcode" name="postcode" required>
        <button type="submit" class="modal-change-btn">Change</button>
    </form>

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

</main>
<script src="js/admin_settings.js"></script>
<?php include __DIR__ . '/../view/partials/admin_footer.php'; ?>
</body>

</html>