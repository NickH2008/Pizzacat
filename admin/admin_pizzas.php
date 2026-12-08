<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pizzas</title>
    <link rel="icon" href="Assets/pizza-logo-admin.png" type="image/png">
    <link rel="stylesheet" href="css/admin_main.css">
    <link rel="stylesheet" href="css/admin_header.css">
    <link rel="stylesheet" href="css/admin_footer.css">
    <link rel="stylesheet" href="css/admin_pizzas.css">
</head>

<body>
<?php include __DIR__ . '/../view/partials/admin_header.php'; ?>
<main>
    <form action="search.php" method="GET">
        <input type="text" placeholder="Search pizzas..." oninput="get_data(this.value)" />
    </form>
    <div class="add-button-container">
        <a href="/pizzacat/admin/editIngredient">Edit Ingredient</a>
        <div class="select-wrapper">
            <select id="pizzaType">
                <option value="all" selected>All</option>
                <option value="customise">customize</option>
                <option value="standard">standard</option>
            </select>
            <select id="pizzaCategory">
                <option value="all">All</option>
                <option value="standard">Standard</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="vegan">Vegan</option>
            </select>

        </div>
        <a href="/pizzacat/admin/addPizza">Add Pizza</a>
    </div>
    <div class="pizzas-container">
    </div>
    <div class="detail-container-background">
        <div class="pizza-detail-container">
            <div class="close">×</div>
            <div class="pizza-detail">
                <div class="pizza-image-edit">
                    <img src="./Assets/pizza-logo-admin.png" alt="">
                    <button>Edit</button>
                </div>
                <div class="pizza-detail-info">
                    <h2 id="pizza_name_detail">pizza name

                    </h2>
                    <p id="pizza_info">pizza pizzapizzapizzapizzapizzapizza

                    </p>
                    <p id="price">$55
                        <button id="editInfo">Edit</button>
                    </p>
                </div>
                <fieldset>
                    <legend>Select discount:</legend>
                    <div>
                        <input type="radio" id="0%" name="discount" value="0%" discount="0"  checked/>
                        <label for="0%">noting</label>
                    </div>
                    <div>
                        <input type="radio" id="10%" name="discount" value="10%" discount="0.1"/>
                        <label for="10%">10%</label>
                    </div>
                    <div>
                        <input type="radio" id="25%" name="discount" value="25%" discount="0.25"/>
                        <label for="25%">25%</label>
                    </div>
                    <div>
                        <input type="radio" id="50%" name="discount" value="50%" discount="0.5"/>
                        <label for="50%">50%</label>
                    </div>
                    <div>
                        <input type="radio" id="75%" name="discount" value="75%" discount="0.75"/>
                        <label for="75%">75%</label>
                    </div>
                    <div>
                        <input type="radio" id="90%" name="discount" value="90%" discount="0.9"/>
                        <label for="90%">90%</label>
                    </div>
                <button>Change</button>
                </fieldset>
            </div>
            <div class="ingredient-details">
            </div>
        </div>
    </div>
</main>

<script src="js/admin_pizzas.js"></script>
<?php include __DIR__ . '/../view/partials/admin_footer.php'; ?>
</body>

</html>