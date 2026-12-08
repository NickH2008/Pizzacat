<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AboutUs</title>
    <link rel="icon" href="./public/Assets/pizza-logo.png" type="image/png">
    <link rel="stylesheet" href="/pizzacat/public/css/main.css">
    <link rel="stylesheet" href="/pizzacat/public/css/header.css">
    <link rel="stylesheet" href="/pizzacat/public/css/footer.css">
    <link rel="stylesheet" href="/pizzacat/public/css/aboutUS.css">

</head>
<body>
<?php include __DIR__ . '/../view/partials/header.php'; ?>
<main>

    <div class="timeline-container">
        <div class="event-item">
            <img src="./public/Assets/cat-chef.png" alt="Where it all began">
            <div class="text">
                <div class="dates">2022<br></div>
                <div class="date">13 mei<br></div>
                <div class="content">
                    <h2>Where it all began</h2>
                    <p>In a small kitchen in Amersfoort, a passionate pizza lover named Marco began baking homemade pizzas using secret family recipes. Word spread quickly—his pizzas were cheesy, crispy, and unforgettable.</p>
                </div>
            </div>
        </div>
        <div class="event-item">
            <img src="./public/Assets/about-pizza1.png" alt="First shop opens">
            <div class="text">
                <div class="dates">DAG<br></div>
                <div class="date">19 mei<br></div>
                <div class="content">
                    <h2>The first shop opens</h2>
                    <p>With growing demand from friends and neighbors, Marco opened his first pizza shop: a cozy little place with a warm oven and an even warmer welcome.</p>
                </div>
            </div>
        </div>

        <div class="event-item">
            <img src="./public/Assets/about-pizzapull.png" alt="First shop opens">
            <div class="text">
                <div class="dates">DAG<br></div>
                <div class="date">25 mei<br></div>
                <div class="content">
                    <h2>Second location</h2>
                    <p>After years of full tables and happy faces, a second location opened in a nearby town. The dream was growing, one slice at a time.</p>
                </div>
            </div>
        </div>

        <div class="event-item">
            <img src="./public/Assets/about-pizza3.png" alt="First shop opens">
            <div class="text">
                <div class="dates">DAG<br></div>
                <div class="date">18 juni<br></div>
                <div class="content">
                    <h2> Delivery service launched</h2>
                    <p>To bring pizza happiness to more people, Marco started a delivery service. Hot, fresh pizza right to your door? Yes, please!</p>
                </div>
            </div>
        </div>

        <div class="event-item">
            <img src="./public/Assets/werken.png" alt="First shop opens">
            <div class="text">
                <div class="dates">DAG<br></div>
                <div class="date">20 juni<br></div>
                <div class="content">
                    <h2> A new generation</h2>
                    <p>Marco’s kids took over the business, adding modern flavors, online ordering, and—yes—a cute black cat mascot in a chef’s hat to carry on the tradition with a twist.</p>
                </div>
            </div>
        </div>


    </div>

    <script src="./public/js/about.js"></script>

</main>
<?php include __DIR__ . '/../view/partials/footer.php'; ?>
</body>
</html>