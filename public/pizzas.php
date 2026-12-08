<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Homepage</title>
    <link rel="icon" href="./public/Assets/pizza-logo.png" type="image/png">
    <link rel="stylesheet" href="/pizzacat/public/css/main.css">
    <link rel="stylesheet" href="/pizzacat/public/css/header.css">
    <link rel="stylesheet" href="/pizzacat/public/css/footer.css">
    <link rel="stylesheet" href="/pizzacat/public/css/home-page.css">
</head>

<body>
<?php include __DIR__ . '/../view/partials/header.php'; ?>
<main>
    <div class="categoryContainer">
        <select id="pizzaCategory">
            <option value="all">All</option>
            <option value="standard">Standard</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="vegan">Vegan</option>
        </select>
    </div>

    <div class="pizza-grid">

    </div>
    <div id="popup" style="display:none;">

        <div class="pizza-info-container">


            <div class="popup-dropdown-buttons">
                <h2 class="pizza-name"></h2>
                <div id="popup-title"></div>
                <p id="pizza-info"></p>
                <div class="pizza-options">
                </div>
                <button class="order-btn">Order</button>

            </div>

            <div class="pizza-ingredients-container">
                <img src="./public/Assets/pizzas/pepperoni_deluxe.jpg" alt="pizza-image" class="pizza-image">
                <div class="ingredients-list">

                </div>
            </div>


            <div id="popup-close" onclick="document.getElementById('popup').style.display='none'">
                &times;
            </div>
        </div>


    </div>

    </div>

</main>
<script src="./public/js/pizza.js"></script>
<!--<script src="./public/js/home-page.js"></script>-->
<!--<script src="./public/js/pizzas.js"></script>-->
<!--<script src="./public/js/cart.js" defer></script>
<?php include __DIR__ . '/../view/partials/footer.php'; ?>
</body>

</html>
