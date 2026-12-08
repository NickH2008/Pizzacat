<?php
session_start();

if (!isset($_SESSION['user_id'])) {
    header('Location: /pizzacat/login');
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your order</title>
    <link rel="icon" href="./public/Assets/pizza-logo.png" type="image/png">
    <link rel="stylesheet" href="/pizzacat/public/css/main.css">
    <link rel="stylesheet" href="/pizzacat/public/css/header.css">
    <link rel="stylesheet" href="/pizzacat/public/css/footer.css">
    <link rel="stylesheet" href="/pizzacat/public/css/payment.css">
</head>
<body>
<?php include __DIR__ . '/../view/partials/header.php'; ?>

<main>

    <div class="content-container">
        <div class="bestelling">
            <h1>Your order</h1>

            <div class="pizzas">

            </div>

            <div class="totalprice">
                <p>Totale prijs:</p>
                <p></p>
            </div>
        </div>


        <div class="payment">
            <form id="payment-form" action="">
                <h1>Payment</h1>
                <p>Email</p>
                <input type="email" id="email" name="owner_email" placeholder="Email">
                <p>Fullname</p>
                <input type="text" id="name" name="owner_name" placeholder="Fullname">
                <div class="checkboxes">
                    <input type='radio' name='dealType' value='1' id="delivery">
                    <label for="delivery">Delivery</label>
                    <br>
                    <input type='radio' name='dealType' value='2' id="pick-up">
                    <label for="pick-up">Pick-up</label>
                </div>
                <p>Street + Nr</p>
                <input type="text" id="address" name="owner_address" placeholder="Street + Number">
                <p>Zip Code</p>
                <input type="text" id="postcode" name="owner_postcode" placeholder="Zip Code">
                <p>Select your payment method.</p>
                <div class="payment-methods">
                    <input type="radio" name="payment-method" id="method1" value="ideal">
                    <label for="method1" class="payment-box">
                        <img src="public/Assets/ideal.png" alt="">
                        Ideal
                    </label>
                    <input type="radio" name="payment-method" id="method2" value="creditcard">
                    <label for="method2" class="payment-box">
                        <img src="public/Assets/creditcard.png" alt="">
                        Credit Card
                    </label>
                    <input type="radio" name="payment-method" id="method3" value="paypal">
                    <label for="method3" class="payment-box">
                        <img src="public/Assets/paypal.png" alt="">
                        PayPal
                    </label>
                    <input type="radio" name="payment-method" id="method4" value="googlepay">
                    <label for="method4" class="payment-box">
                        <img src="public/Assets/googlepay.png" alt="">
                        Google Pay
                    </label>
                </div>
                <div id="bank-options" style="display: none;">
                    <select id="select-bank" name="bank">
                        <option value="" draggable="false">Select your bank</option>
                        <option value="ING" draggable="false">ING</option>
                        <option value="ABN AMRO" draggable="false">ABN AMRO</option>
                        <option value="RaboBank" draggable="false">RaboBank</option>
                    </select>
                </div>
                <button class="continue-button" type="submit">Continue to Pay →</button>
            </form>
        </div>
    </div>
</main>

<script src="./public/js/payment.js"></script>
<script src="./public/js/order.js"></script>
<!--<script src="./public/js/cart.js"></script>-->
<?php include __DIR__ . '/../view/partials/footer.php'; ?>
</body>
</html>
