<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>customize your own pizza</title>
    <link rel="icon" href="./public/Assets/pizza-logo.png" type="image/png">
    <link rel="stylesheet" href="/pizzacat/public/css/main.css">
    <link rel="stylesheet" href="/pizzacat/public/css/header.css">
    <link rel="stylesheet" href="/pizzacat/public/css/footer.css">
    <link rel="stylesheet" href="/pizzacat/public/css/customizePizza.css">


</head>
<body>
<?php include __DIR__ . '/../view/partials/header.php'; ?>
<main>
    <div class="customizePizza-image-part">
        <div class="customizePizza-image-container">
            <img src="./public/Assets/customizePizza/pizza_dough.png" alt="pizza" class="size-medium">

            <img src="./public/Assets/customizePizza/tomato_sauce.png" alt="" id="sauce" class="size-medium">

        </div>
    </div>
    <form class="customizePizza-menu-part">
        <!--        <h4>Customize your pizza</h4>-->
        <h4>Select you pizza's size</h4>

        <div class="size-part"></div>
        <h4>Sauce</h4>
        <div class="sauce-part"></div>

        <h4>Ingredient</h4>
        <div class="ingredient-part"></div>


        <label for="pizza_name" id="pizza_name_label">Please give your pizza a name</label>
        <input type="text" name="pizza_name" id="pizza_name" placeholder="Pizza name" required>

        <label for="comment" id="comment_label">Add a comment about your pizza (optional) </label>
        <textarea name="comment" id="comment" cols="30" rows="10" placeholder=""></textarea>
        <p id="total_price">total price:</p>
        <div id="cancel">Cancel</div>
        <button type="submit">Order</button>
    </form>
</main>
<script src="./public/js/customizePizza.js"></script>
<script src="./public/js/main.js"></script>

<?php include __DIR__ . '/../view/partials/footer.php'; ?>
</body>
</html>