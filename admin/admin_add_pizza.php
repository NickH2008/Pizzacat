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
    <link rel="stylesheet" href="css/admin_add_pizza.css">
</head>

<body>
<?php include __DIR__ . '/../view/partials/admin_header.php'; ?>
<main>
    <div class="add-part">


        <div class="sections-control">
            <h2 class="add-pizza-tag active">Pizza's</h2>
            <h2 class="add-size-tag">Size</h2>
            <h2 class="add-sauce-tag">Sauce</h2>
            <h2 class="add-ingredient-tag">Ingredient</h2>
        </div>


        <div class="add-container">

            <div class="add-pizza-part active">
                <form action="" id="pizzaForm">

                    <img src="" alt="pizza_example" id="pizza_example">
                    <input type="file" name="pizza_image" required id="pizza_image">
                    <div class="size-part"></div>
                    <h4>Sauce</h4>
                    <div class="sauce-part"></div>

                    <h4>Ingredient</h4>
                    <div class="ingredient-part"></div>


                    <label for="pizza_name" id="pizza_name_label">Please give your pizza a name</label>
                    <input type="text" name="pizza_name" id="pizza_name" placeholder="Pizza name" required>

                    <label for="comment" id="comment_label">Add a comment about your pizza (optional) </label>
                    <textarea name="comment" id="comment" cols="30" rows="10" placeholder="" required></textarea>
                    <label for="pizza_price" id="pizza_price_label">Add pizza price </label>
                    <input type="number" id="pizza_price" name="pizza_price" min="0" step="0.01" required>
                    <div id="cancel">Cancel</div>
                    <button type="submit">Order</button>
                </form>
            </div>


            <div class="add-size-part">


                <div class="size-example"><img src="./Assets/pizza_size.png" alt=""><i>size name</i><span>€price</span>
                </div>

                <form action="" id="sizeForm">

                    <label for="size_name">Size's name</label>
                    <input type="text" id="size_name" name="size_name" required>

                    <label for="size_price">Price (€):</label>
                    <input type="number" id="size_price" name="size_price" min="0" step="0.01" required>
                    <button type="submit">Add</button>


                </form>
            </div>


            <div class="add-sauce-part" >
                <div class="add-sauce-form">
                    <div class="sauce-option-example"><img src="./Assets/pizza_size.png" alt=""><i>sauce name</i><span>€price</span>
                    </div>
                    <form action="" id="sauceForm"  enctype="multipart/form-data">

                        <label for="sauce_image">sauce's image</label>
                        <input type="file" id="sauce_image" name="sauce_image" required>

                        <label for="sauce_name">sauce's name</label>
                        <input type="text" id="sauce_name" name="sauce_name" required>

                        <label for="sauce_price">Price (€):</label>
                        <input type="number" id="sauce_price" name="sauce_price" min="0" step="0.01" required>
                        <button type="submit">Add</button>
                    </form>
                </div>


                <div class="sauce-example">
                    <div class="sauce-example-image">
                        <img src="./Assets/pizza_dough.png" alt="pizza_dough">
                        <img src="" alt="" id="new-sauce" style="display: none">
                    </div>
                </div>

            </div>

            <div class="add-ingredient-part">
                <div class="add-sauce-form">
                    <div class="ingredient">
                        <div class="ingredient-info"><label for="mozzarella_cheese">
                                <img src="./Assets/pizza_size.png" alt="">
                                <i>Mozzarella Cheese</i></label>
                        </div>
                        <div class="ingredient-option"><span class="price"> €0.8</span>
                            <button class="remove-ingredient stop" ingredient="mozzarella_cheese" type="button">
                                <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <path d="M20.5001 6H3.5" stroke="var(--main-red)" stroke-width="1.5"
                                          stroke-linecap="round"></path>
                                    <path d="M9.5 11L10 16" stroke="var(--main-red)" stroke-width="1.5"
                                          stroke-linecap="round"></path>
                                    <path d="M14.5 11L14 16" stroke="var(--main-red)" stroke-width="1.5"
                                          stroke-linecap="round"></path>
                                    <path d="M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571C8.65431 4.03708 8.69575 3.91276 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697C15.5433 4.62992 15.5522 4.65651 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6"
                                          stroke="var(--main-red)" stroke-width="1.5"></path>
                                    <path d="M18.3735 15.3991C18.1965 18.054 18.108 19.3815 17.243 20.1907C16.378 21 15.0476 21 12.3868 21H11.6134C8.9526 21 7.6222 21 6.75719 20.1907C5.89218 19.3815 5.80368 18.054 5.62669 15.3991L5.16675 8.5M18.8334 8.5L18.6334 11.5"
                                          stroke="var(--main-red)" stroke-width="1.5" stroke-linecap="round"></path>
                                </svg>
                            </button>
                            <input type="number" name="mozzarella_cheese" ingredient_id="1" id="mozzarella_cheese"
                                   min="0" max="5">
                            <button class="add-ingredient" type="button" ingredient="mozzarella_cheese">+</button>
                        </div>
                    </div>


                    <form action="" id="ingredientForm"  enctype="multipart/form-data">

                        <label for="ingredient_icon_image">ingredient icon's image</label>
                        <input type="file" id="ingredient_icon_image" name="ingredient_icon_image" required>

                        <label for="ingredient_image">ingredient's image</label>
                        <input type="file" id="ingredient_image" name="ingredient_image" required>

                        <label for="ingredient_name">sauce's name</label>
                        <input type="text" id="ingredient_name" name="ingredient_name" required>

                        <label for="ingredient_price">Price (€):</label>
                        <input type="number" id="ingredient_price" name="ingredient_price" min="0" step="0.01" required>
                        <button type="submit">Add</button>
                    </form>
                </div>

                <div class="sauce-example">
                    <div class="sauce-example-image">
                        <img src="./Assets/pizza_size.png" alt="pizza_dough">
                        <img src="" alt="" id="new-ingredient" style="display: none">
                    </div>
                </div>

            </div>
        </div>
    </div>
</main>
<script src="js/admin_add_pizza_page_control.js"></script>
<script src="./js/admin_add_pizza_get_ingredient.js"></script>
<script src="./js/admin_add_pizza_add.js"></script>


<?php include __DIR__ . '/../view/partials/admin_footer.php'; ?>
</body>

</html>