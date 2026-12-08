<?php
if (isset($_SESSION['user_id'])||isset($_SESSION['user_role']) || $_SESSION['user_role'] == 'admin') {
header('Location: /pizzacat/admin/pizzas');
exit;
}
?>
<!doctype html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport"
          content="width=device-width, user-scalable=no, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <link rel="icon" href="Assets/pizza-logo-admin.png" type="image/png">
    <link rel="stylesheet" href="css/admin_main.css">
    <link rel="stylesheet" href="css/admin_login.css">
    <title>Catmin login</title>
</head>
<body>
<main>
    <div class="left">

        <form id="LogForm" action="" method="post">
            <img src="Assets/pizza-logo-admin.png" alt="logo">
            <h1>Login</h1>
            <p>
                Welcome! Please fill in your email and password to sign into your account.<br>
            </p>
            <div>


                <label for="username">
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="6" r="4" stroke="var(--main-white)" stroke-width="2"/>
                        <path d="M19.9975 18C20 17.8358 20 17.669 20 17.5C20 15.0147 16.4183 13 12 13C7.58172 13 4 15.0147 4 17.5C4 19.9853 4 22 12 22C14.231 22 15.8398 21.8433 17 21.5634"
                              stroke="var(--main-white)" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </label>
                <input type="email" name="email" placeholder="Email Address" required>
            </div>
            <div>


                <label for="password">

                    <svg width="30" height="30" viewBox="0 0 31 37" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2.52181 36.4484H28.2911C29.3585 36.4484 30.2238 35.7247 30.2238 34.832V16.5123C30.2238 15.6196 29.3585 14.8959 28.2911 14.8959H26.3584V10.0465C26.3584 4.99582 21.4454 0.886719 15.4065 0.886719C9.36756 0.886719 4.45451 4.99582 4.45451 10.0465V14.8959H2.52181C1.45445 14.8959 0.589111 15.6196 0.589111 16.5123V34.832C0.589111 35.7247 1.45445 36.4484 2.52181 36.4484ZM17.3392 26.2094V28.3662C17.3392 29.2589 16.4738 29.9826 15.4065 29.9826C14.3391 29.9826 13.4738 29.2589 13.4738 28.3662V26.2094C12.6919 25.7175 12.1853 24.9352 12.1853 24.0557C12.1853 22.5702 13.6303 21.3616 15.4065 21.3616C17.1826 21.3616 18.6276 22.5702 18.6276 24.0557C18.6276 24.9352 18.121 25.7175 17.3392 26.2094ZM8.31991 10.0465C8.31991 6.77843 11.4989 4.1196 15.4065 4.1196C19.314 4.1196 22.493 6.77843 22.493 10.0465V14.8959H8.31991V10.0465Z"
                              fill="white"/>
                    </svg>

                </label>
                <input type="password" name="password" placeholder="Password" required>
            </div>
            <div>
                <input type="checkbox" name="remember" id="remember"><label for="remember">Remember me</label>
                <button type="submit" name="login">Login</button>
            </div>
        </form>
    </div>
    <div class="right">
    <img src="Assets/admin_page_icon.png" alt="logo">
    </div>
</main>
<script src="js/admin_login.js"></script>
</body>
</html>