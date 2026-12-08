<?php
session_start();

if (isset($_SESSION['user_id'])) {
    header('Location: /pizzacat/index');
    exit;
}
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login</title>
    <link rel="icon" href="./public/Assets/pizza-logo.png" type="image/png">
    <link rel="stylesheet" href="/pizzacat/public/css/main.css">
    <link rel="stylesheet" href="/pizzacat/public/css/header.css">
    <link rel="stylesheet" href="/pizzacat/public/css/logsign.css">

</head>

<body>
    <?php include __DIR__ . '/../view/partials/header.php'; ?>

    <main class="mainLog" id="mainLog">
        <div class="form-box active" id="form-boxA">
            <div class="login-containerA">
                <h1>Login</h1>
                <p>Welcome! Please fill in your email and password to log into your account.</p>
                <p class="small">Dont already have an account? <a class="orange" href="#" onclick="showSignup(event)">Create a new account</a></p>
            </div>
            <div class="login-containerB">
                <form action="" method="POST" id="LogForm">
                    <div class="input-group">

                        <label for="email"></label>
                        <svg fill="#ffffff" width="10%" height="10%" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                            <path d="M16 15.503A5.041 5.041 0 1 0 16 5.42a5.041 5.041 0 0 0 0 10.083zm0 2.215c-6.703 0-11 3.699-11 5.5v3.363h22v-3.363c0-2.178-4.068-5.5-11-5.5z" />
                        </svg>
                        <input type="text"  name="LogEmail" required placeholder="Email Address">

                    </div>
                    <div class="input-group">
                        <label for="password"></label>
                        <svg xmlns="http://www.w3.org/2000/svg" width="10%" height="10%" viewBox="0 0 24 24" fill="#ffffff">
                            <path d="M12 14.5V16.5M7 10.0288C7.47142 10 8.05259 10 8.8 10H15.2C15.9474 10 16.5286 10 17 10.0288M7 10.0288C6.41168 10.0647 5.99429 10.1455 5.63803 10.327C5.07354 10.6146 4.6146 11.0735 4.32698 11.638C4 12.2798 4 13.1198 4 14.8V16.2C4 17.8802 4 18.7202 4.32698 19.362C4.6146 19.9265 5.07354 20.3854 5.63803 20.673C6.27976 21 7.11984 21 8.8 21H15.2C16.8802 21 17.7202 21 18.362 20.673C18.9265 20.3854 19.3854 19.9265 19.673 19.362C20 18.7202 20 17.8802 20 16.2V14.8C20 13.1198 20 12.2798 19.673 11.638C19.3854 11.0735 18.9265 10.6146 18.362 10.327C18.0057 10.1455 17.5883 10.0647 17 10.0288M7 10.0288V8C7 5.23858 9.23858 3 12 3C14.7614 3 17 5.23858 17 8V10.0288" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                        <input type="password" name="LogPassword" required placeholder="Password">
                    </div>
                    <button type="submit">Login</button>
                </form>
            </div>
        </div>

        <div class="form-box " id="form-boxB">
            <div class="login-containerA">
                <h1>Sign up</h1>
                <p>Welcome! Please fill in your email and password to sign into your account.</p>
                <p class="small">Already have an account? <a class="orange" href="#" onclick="showLogin(event)">Log in</a></p>
            </div>
            <div class="login-containerB">
                <form action="" method="POST" id="SignForm">
                    <div class="input-group">
                        <label for="email"></label>
                        <input type="text" name="email" required placeholder="Email Address">
                    </div>
                    <div class="input-group">
                        <label for="password"></label>
                        <input type="password" name="password" required placeholder="Password">
                    </div>
                    <div class="input-group">
                        <label for="password"></label>
                        <input type="password" name="verifyPassword" required placeholder="Confirm Password">
                    </div>
                    <button type="submit">Sign up</button>
                </form>
                
            </div>
        </div>

        <div class="pizza_container">
            <img src="/pizzacat/public/Assets/pizzaB.png" alt="Pizza Logo" class="active">
            <img src="/pizzacat/public/Assets/pizzaA.png" alt="Pizza Logo">
        </div>


    </main>

    <script src="./public/js/login.js"></script>
    <script src="./public/js/registerUser.js"></script>


</body>

</html>