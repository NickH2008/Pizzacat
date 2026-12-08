<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Us</title>
    <link rel="icon" href="./public/Assets/pizza-logo.png" type="image/png">
    <link rel="stylesheet" href="/pizzacat/public/css/main.css">
    <link rel="stylesheet" href="/pizzacat/public/css/header.css">
    <link rel="stylesheet" href="/pizzacat/public/css/footer.css">
    <link rel="stylesheet" href="/pizzacat/public/css/contactUs.css">
</head>
<body>
<?php include __DIR__ . '/../view/partials/header.php'; ?>


<main>

    <div class="contact-header">
        <h1>Online Guestservice</h1>
        <p>We are available Monday through Friday between 10:00 and 20:30 via our social channels. Contact us via Facebook or via email to pizzacathelp@gmail.com and we will respond to your questions quickly!
        </p>
        <p>You can also send a message via the site, this will take us a little longer to see, but we will still do our best to respond quickly.</p>
    </div>
    <img src="/pizzacat/public/Assets/WallCat2.png" alt="Side Cat" class="side-cat">

    <div class="bericht-box">
        <h2>Send a message</h2>
        <div class="button-container">
            <button id="contactButton" class="active" onclick="showContact()">1. Contact details</button>
            <button id="questionsButton" onclick="showQuestions()">2. Questions</button>
        </div>
        <div id="content">
            <form action="#" method="post" class="contact-form">
                <label for="name">First and last name (required)</label>
                <input type="text" id="name" name="name" placeholder="henkiejan" required>

                <label for="email">Email (required)</label>
                <input type="email" id="email" name="email" placeholder="henkiejan@gmail.com" required>

                <label for="phone">Phone Number (required)</label>
                <input type="text" id="phone" name="phone" placeholder="+31 6 12 34 56 78" required>
            </form>
        </div>
    </div>

    <div class="perscontact">
    <h1>Contact - for media only</h1>
        <p>Journalists can contact one of our spokespersons from Team Catmins.
            We are happy to give you insight into our PizzaCat, the quality of our products,
            our employees and, for example, our role as a good neighbor in society. We will also answer any further press questions you may have.</p>

        <h2>Phone</h2>
        <p>We are available to journalists by telephone from Monday to Sunday between 8:00 AM and 10:00 PM on: 06-42069000</p>

        <h2>E-mail</h2>
        <p>We can be reached by email at: pizzacathelp@gmail.com from Monday to Friday between 9am and 5pm.</p>
        <p class="endP">If you have any media inquiries about our company or have a complaint you would like to file, please email Idontcarelol@gmail.com</p>

        <h1 class="image-h1">
            <img src="./public/Assets/DrawnCat1.png" alt="Drawn Cat" class="drawn-cat">
        </h1>
    </div>




    <script>
        function showContact() {
            document.getElementById('contactButton').classList.add('active');
            document.getElementById('questionsButton').classList.remove('active');
            document.getElementById('content').innerHTML = `
            <form action="#" method="post" class="contact-form">
                <label for="name">First and last name (required)</label>
                <input type="text" id="name" name="name" placeholder="henkiejan" required>

                <label for="email">Email (required)</label>
                <input type="email" id="email" name="email" placeholder="henkiejan@gmail.com" required>

                <label for="phone">Phone Number (required)</label>
                <input type="text" id="phone" name="phone" placeholder="+31 6 12 34 56 78" required>
            </form>
            `;
        }

        function showQuestions() {
            document.getElementById('questionsButton').classList.add('active');
            document.getElementById('contactButton').classList.remove('active');
            document.getElementById('content').innerHTML = `
                <div class="questions-content">
                     <textarea id="vraag" placeholder="Ask your questions here."></textarea>
                <input type="button" id="send-knop" value="Verstuur">
                </div>

            `;
        }
    </script>
</main>


<?php include __DIR__ . '/../view/partials/footer.php'; ?>
</body>
</html>
