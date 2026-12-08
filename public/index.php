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
    <div class="je-moeder">
        <img src="/pizzacat/public/Assets/index-background.png" id="slider-background" alt="Oven Background">
        <div class="pizzas" id="pizzas">
            <img src="/pizzacat/public/Assets/houtschep.png" id="houtschep">
            <img src="/pizzacat/public/Assets/homepizza1.png" id="homepizza" alt="Pizza">
        </div>
    </div>


    <div class="boxes-container">
        <div class="box">
            <img src="./public/Assets/pizza-hover.png" alt="Pizza 1">
            <div class="box-text">
                Best Pizza
                <div class="box-text-more">freshly baked pizzas with the finest ingredients!</div>
            </div>

        </div>
        <div class="box">
            <img src="./public/Assets/pizza-hover.png" alt="Pizza 2">
            <div class="box-text">
                Best Quality
                <div class="box-text-more">We guarantee top quality in every bite, every time.</div>
            </div>

        </div>
        <div class="box">
            <img src="./public/Assets/pizza-hover.png" alt="Pizza 3">
            <div class="box-text">
                Online Order
                <div class="box-text-more">Order online easily and get your pizza delivered fast!</div>
            </div>


        </div>
        <div class="box">
            <img src="./public/Assets/pizza-hover.png" alt="Pizza 4">
            <div class="box-text">
                24/7 Services
                <div class="box-text-more">We are open all day, every day, for your convenience.</div>
            </div>
        </div>
    </div>

    <div class="red-line-title">
        <span class="red-line-text">pizzas</span>
    </div>
    <div class="pizza-background-container">

        <!-- Search bar on top of the image -->
        <img src="./public/Assets/Group 1.png" alt="Pizza Background" class="pizza-background">


        <div class="search-bar-container">
            <p>Where shall we work our magic?</p>

            <h2>
                Search for pizzas...
            </h2>
        </div>
        <div class="chef-cat">
            <img src="./public/Assets/ChefCat.png" alt="Chef Cat">
        </div>

    </div>

    <div id="discounted-pizzas"></div>

    </div>
    <div class="custom-pizza-home">
        <div class="custom-pizza-image">
            <img src="./public/Assets/ingredients.png" alt="Ingredients">
        </div>
        <div class="custom-pizza-text">
            <h2>Customize Your Own Pizza</h2>
            <p>Choose from a variety of ingredients to create your perfect pizza.</p>
            <a href="/pizzacat/customizePizza" class="custom-pizza-btn">Start Customizing</a>
            <img src="./public/Assets/cat-chef-1.png" alt="Pizza" class="PIZZA-image">
            <h3 class="PIZZA-text">PIZZA</h3>
        </div>
    </div>


    <div class="app">
        <div class="app-in">


            <img src="./public/Assets/app-img.png" alt="App Image" class="app-image">
            <div class="app-text">
                <h2>Op de hoogte blijven van onze deals en nieuwe producten? Download dan nu de Cat-pizza App!</h2>
                <div class="app-store-buttons">
                    <a href="#" target="_blank">
                        <img src="./public/Assets/AppStore.png" alt="Download on the App Store" class="store-badge">
                    </a>
                    <a href="#" target="_blank">
                        <img src="./public/Assets/googlePlay.png" alt="Get it on Google Play" class="store-badge">
                    </a>
                </div>
            </div>
        </div>
    </div>
    <div class="newsletter-wrapper">
        <div class="newsletter-text">
            <h1>Altijd up-to-date<br>met de Colonel’s nieuwsbrief</h1>
            <p>
                In de e-nieuwsbrief deelt de Colonel onze laatste deals, handige tips, gave winacties, evenementen,
                banen bij KFC, gratis cadeautjes… en nog zoveel meer! Klinkt heerlijk toch? Inschrijven die handel!
            </p>
            <a href="/pizzacat/contactUs" class="subscribe-button">Stuur Bericht</a>
        </div>
        <div class="newsletter-image">
            <img src="./public/Assets/cat-news.png" alt="Witte kat op rode achtergrond"/>
        </div>
    </div>
    <div id="popup" style="display: none;">
        <h2 id="popup-title"></h2>
        <div id="pizza-options"></div>
        <button onclick="submitPizza(event)">Toevoegen aan winkelmand</button>
    </div>

</main>

<?php include __DIR__ . '/../view/partials/footer.php'; ?>
</body>
<script src="./public/js/home-page.js" defer></script>
<script src="./public/js/pizzaschep.js" defer></script>
<script src="./public/js/main.js" defer></script>
</html>