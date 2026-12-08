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
    <link rel="stylesheet" href="/pizzacat/public/css/sollicitatie.css">
</head>
<body>
<?php include __DIR__ . '/../view/partials/header.php'; ?>

<main>
    <form>
        <h1>Job Application</h1>
        <p>Name</p>
        <input type="text" name="naam" placeholder="">
        <p>Phone-number</p>
        <input type="text" name="naam" placeholder="">
        <p>E-mail address</p>
        <input type="text" name="naam" placeholder="">
        <p>When were you born? (dd/mm/yyyy)</p>
        <input type="text" name="naam" placeholder="">
        <p>Place of residence</p>
        <input type="text" name="naam" placeholder="">
        <p>Are you able to speak and write Dutch aswell as English on a professional level?</p>
        <div class="checkboxes">
        <input type='radio' name='dutch' value='yes' id="dutch_yes">
        <label for="dutch_yes">Yes</label></div>
        <div class="checkboxes">
        <input type='radio' name='dutch' value='yes' id="dutch_no">
        <label for="dutch_yes">No</label></div>
        <p>Why do you want to work at Pizza-Cat?</p>
        <textarea></textarea>
        <p>Upload je CV</p>
        <input type="file" name="file">
        <p>Upload je motivatie</p>
        <input type="file" name="file">
        <input type="button" value="Post your application" class="submit-button">
    </form>

</main>




<?php include __DIR__ . '/../view/partials/footer.php'; ?>
</body>

</html>