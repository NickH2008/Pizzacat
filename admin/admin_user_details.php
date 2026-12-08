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
    <link rel="stylesheet" href="css/admin_user_details.css">
</head>

<body>
<?php include __DIR__ . '/../view/partials/admin_header.php'; ?>
<main>
  <h1 id="userName"></h1>
    <p id="userId"></p>
    <p id="userAddress"></p>
    <p id="userPostCode"></p>
    <h2 id="changeInfoBtn">Change Info</h2>
    <div class="modal" id="infoModal">
        <div class="modal-content">
            <span class="close-btn" id="closeInfoModal">&times;</span>

            <h2 class="modal-title">Change Info</h2>
            <div class="modal-underline"></div>
            <form id="changeInfoForm">
                <input type="text" placeholder="name" name="name" required>
                <input type="text" placeholder="address" name="address" required>
                <input type="text" placeholder="postcode" name="postcode" required>
                <button type="submit" class="modal-change-btn">Change</button>
            </form>
        </div>
    </div>
    <div class="orders-container">
    </div>
</main>
<script src="js/admin_user_details.js"></script>
<script>
    const details = document.querySelectorAll("details");

    document.querySelectorAll("details").forEach((detail) => {
        const content = detail.querySelector(".order-details");

        content.style.height = "0px";

        detail.addEventListener("toggle", () => {
            if (detail.open) {

                content.style.height = content.scrollHeight + "px";

                content.addEventListener("transitionend", function handler() {
                    content.style.height = "auto";
                    content.removeEventListener("transitionend", handler);
                });
            } else {

                content.style.height = content.scrollHeight + "px";
                requestAnimationFrame(() => {
                    content.style.height = "0px";
                });
            }
        });
    });
</script>
<?php include __DIR__ . '/../view/partials/admin_footer.php'; ?>
</body>

</html>