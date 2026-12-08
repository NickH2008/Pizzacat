<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>404</title>
    <link rel="icon" href="./Assets/pizza-logo.png" type="image/png">
    <link rel="stylesheet" href="css/admin_main.css">
    <link rel="stylesheet" href="css/admin_header.css">
    <link rel="stylesheet" href="css/admin_footer.css">
    <style>
        main {
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;

            padding: 100px 0;
        }

        .Message {
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .Image_container {
            width: 15vw;
            height: 15vw;
            display: flex;
            justify-content: flex-end;
            align-items: center;
        }
        .Image_container img{
            max-height: 200px;
            max-width: 200px;
            width: 100%;
            height: 100%;
            object-fit: cover;
            overflow: visible;
        }
        .Message_text {
            width: 20vw;
            height: 15vw;
            padding-left: 2vw;
            padding-bottom: 6vw;
            font-size: 1vw;
        }
        @media screen and (min-width: 1580px) {
            .Message_text {
                font-size: 0.9vw;

            }
        }
        @media screen and (min-width: 1780px) {
            .Message_text {
                font-size: 0.7vw;
            }
        }
        h1{
            font-family: var(--logo-font);
            font-size: 5em;
            color: var(--main-red);
            margin-bottom: 0;
        }
    </style>
</head>

<body>
<?php include __DIR__ . '/../view/partials/admin_header.php'; ?>

<main>
    <div class="Message">
        <div class="Image_container">
            <img src="./Assets/FooterCat1.png" alt="404">
        </div>
        <div class="Message_text">
            <h1>404</h1>
            <h2>Page not found</h2>
            <p>The page you are looking for does not exist</p>
            <a href="/admin/pizzas">Go back to the pizza's page</a>
        </div>
    </div>
</main>


<?php include __DIR__ . '/../view/partials/admin_footer.php'; ?>
</body>

</html>