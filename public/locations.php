<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Locaties</title>
    <link rel="icon" href="./public/Assets/pizza-logo.png" type="image/png">
    <link rel="stylesheet" href="/pizzacat/public/css/main.css">
    <link rel="stylesheet" href="/pizzacat/public/css/header.css">
    <link rel="stylesheet" href="/pizzacat/public/css/footer.css">
    <link rel="stylesheet" href="/pizzacat/public/css/locations.css">
</head>
<body>
<?php include __DIR__ . '/../view/partials/header.php'; ?>

<main>
    <div class="locations_container">
        <h1>Locations</h1>
        <form action="">
            <input type="text" placeholder="Search a location">
        </form>
        <div class="locations">
        </div>

    </div>
    <div class="map">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2214.2405345038196!2d5.4010016761703366!3d52.17404896178571!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c647dc6e8447b3%3A0xb09e085c22c81c5!2sICT%20College%20Amersfoort%20-%20ROC%20Midden%20Nederland!5e1!3m2!1snl!2snl!4v1749033361420!5m2!1snl!2snl"
                style="border:0;" allowfullscreen="" loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"></iframe>
    </div>
</main>
<script src="./public/js/locations.js"></script>
<?php include __DIR__ . '/../view/partials/footer.php'; ?>
</body>
</html>