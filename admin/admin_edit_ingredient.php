<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AddPizzas</title>
    <link rel="icon" href="Assets/pizza-logo-admin.png" type="image/png">
    <link rel="stylesheet" href="css/admin_main.css">
    <link rel="stylesheet" href="css/admin_header.css">
    <link rel="stylesheet" href="css/admin_footer.css">
    <link rel="stylesheet" href="css/admin_edit_ingredient.css">
</head>

<body>
<?php include __DIR__ . '/../view/partials/admin_header.php'; ?>
<main>
    <div class="add-part">


        <div class="sections-control">
            <h2 class="edit-size-tag active">Size</h2>
            <h2 class="edit-sauce-tag">Sauce</h2>
            <h2 class="edit-ingredient-tag">Ingredient</h2>
        </div>


        <div class="edit-container">
            <div class="edit-size-part active">

            </div>


            <div class="edit-sauce-part">

            </div>

            <div class="edit-ingredient-part">

            </div>
        </div>
    </div>
</main>

<!--<div class="size-edit-container">-->
<!--    <label for="size-name">Size Name</label>-->
<!--    <input type="text" id="size-name">-->
<!--    <label for="size-price">Size Price</label>-->
<!--    <input type="number" id="size-price">-->
<!--    <div>-->
<!--        <button>cancel</button>-->
<!--        <button>Edit</button>-->
<!--    </div>-->
<!--</div>-->

<script src="js/admin_edit_ingredient.js"></script>
<?php include __DIR__ . '/../view/partials/admin_footer.php'; ?>
</body>

</html>