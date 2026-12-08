<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
$user_id = $_SESSION['user_id'] ?? null;
?>

<header>
    <nav>
        <div class="logo">
            <img src="/pizzacat/public/Assets/pizza-logo.png" alt="">
            <a href="/pizzacat/index">
                pizza-cat
            </a>
        </div>
        <div class="phone_logo">
            <img src="/pizzacat/public/Assets/pizza-logo.png" alt="">
        </div>
        <div class="nav-menu">
            <ul>
                <li><a href="/pizzacat/index">Home</a></li>
                <li><a href="/pizzacat/pizzas">Pizza’s</a></li>
                <li><a id="about-us-button">About us</a></li>
                <li><a id="contact-us-button">Contact us</a></li>

                <li><a id="user-page-button" <?php if (!$user_id) echo 'href="/pizzacat/login"'; ?>>

                    <svg width="42" height="41" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="6" r="4" stroke="var(--main-white)" stroke-width="2"/>
                            <path d="M19.9975 18C20 17.8358 20 17.669 20 17.5C20 15.0147 16.4183 13 12 13C7.58172 13 4 15.0147 4 17.5C4 19.9853 4 22 12 22C14.231 22 15.8398 21.8433 17 21.5634"
                                  stroke="var(--main-white)" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </a></li>


                    <li><a id="cart" class="cart"  <?php if (!$user_id) echo 'href="/pizzacat/login"'; ?>>
                            <span id="cart-count">0</span>
                            <svg width="42" height="41" viewBox="0 0 42 41" fill="none"
                                 xmlns="http://www.w3.org/2000/svg">
                                <path d="M16.5255 38.3387C18.3509 38.3387 19.8306 36.859 19.8306 35.0336C19.8306 33.2083 18.3509 31.7285 16.5255 31.7285C14.7002 31.7285 13.2205 33.2083 13.2205 35.0336C13.2205 36.859 14.7002 38.3387 16.5255 38.3387Z"
                                      stroke="var(--main-white)" stroke-width="4" stroke-miterlimit="10"/>
                                <path d="M31.3898 38.3387C33.2152 38.3387 34.6949 36.859 34.6949 35.0336C34.6949 33.2083 33.2152 31.7285 31.3898 31.7285C29.5645 31.7285 28.0847 33.2083 28.0847 35.0336C28.0847 36.859 29.5645 38.3387 31.3898 38.3387Z"
                                      stroke="var(--main-white)" stroke-width="4" stroke-miterlimit="10"/>
                                <path d="M0 2.00001H4.6029C5.65841 1.99815 6.68706 2.33264 7.53961 2.95494C8.39216 3.57724 9.02427 4.45499 9.34423 5.46083L14.8643 23.4744H14.051C12.9541 23.4744 11.9022 23.9102 11.1266 24.6858C10.351 25.4613 9.91527 26.5133 9.91527 27.6101C9.91985 28.704 10.3576 29.7515 11.1327 30.5233C11.9078 31.2952 12.9571 31.7285 14.051 31.7285H31.3551"
                                      stroke="var(--main-white)" stroke-width="4" stroke-miterlimit="10"/>
                                <path d="M13 9H39.4234V12.3051L36.1183 23.8642H16.2878" stroke="var(--main-white)"
                                      stroke-width="4"
                                      stroke-miterlimit="10"/>
                            </svg>

                        </a></li>

                <li id="phone_nav_button">

                    <div class="hamburger" id="hamburger">
                        <div></div>
                        <div></div>
                        <div></div>
                    </div>

                </li>
            </ul>
        </div>
    </nav>
</header>
<ul class="menu-list" id="about-us">
    <li><a href="/pizzacat/locations">
            Locations
        </a></li>
    <li>
        <a href="/pizzacat/aboutUs">Our History</a>
    </li>
</ul>
<ul class="menu-list" id="contact-us">
    <li>
        <a href="/pizzacat/contactUs">Send a message</a>
    </li>
    <li>
        <a href="/pizzacat/sollicitatie">Application</a>
    </li>
</ul>

<?php if ($user_id): ?>
    <ul class="menu-list" id="user">
        <li><a href="/pizzacat/userPage">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="6" r="4" stroke="var(--main-white)" stroke-width="2"/>
                    <path d="M19.9975 18C20 17.8358 20 17.669 20 17.5C20 15.0147 16.4183 13 12 13C7.58172 13 4 15.0147 4 17.5C4 19.9853 4 22 12 22C14.231 22 15.8398 21.8433 17 21.5634"
                          stroke="var(--main-white)" stroke-width="2" stroke-linecap="round"/>
                </svg>
                User Page
            </a></li>
        <li>
            <a href="/pizzacat/logout">
                <svg viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.6377 2H29.2077C30.079 2 30.9145 2.42143 31.5306 3.17157C32.1466 3.92172 32.4927 4.93913 32.4927 6V34C32.4927 35.0609 32.1466 36.0783 31.5306 36.8284C30.9145 37.5786 30.079 38 29.2077 38H22.6377M14.4252 30L22.6377 20M22.6377 20L14.4252 10M22.6377 20H2.92773"
                          stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>

                Logout
            </a>
        </li>
    </ul>


<div class="menu-list" id="cart-list">
    <div class="cart-item-container">


        <div class="cart-item">
            nothing
        </div>


    </div>


    <div class="cartButtons">
        <a id="cart-cancel">Cancel</a>
        <a href="/pizzacat/payment" id="order">Order</a>
    </div>
    <img id="cartCat1" src="./public/Assets/cart-cat (1).png" alt="">
    <img id="cartCat2" src="./public/Assets/cart-cat (2).png" alt="">
</div>
<?php endif; ?>





<ul class="phone_nav" id="phone-nav">
    <li>
        <?php if ($user_id): ?>
            <details>
                <summary>
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="6" r="4" stroke="var(--main-white)" stroke-width="2"/>
                        <path d="M19.9975 18C20 17.8358 20 17.669 20 17.5C20 15.0147 16.4183 13 12 13C7.58172 13 4 15.0147 4 17.5C4 19.9853 4 22 12 22C14.231 22 15.8398 21.8433 17 21.5634"
                              stroke="var(--main-white)" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                    User
                </summary>
                <ul>
                    <li><a href="/pizzacat/userPage">User Page</a></li>
                    <li><a href="/pizzacat/logout">Logout</a></li>
                </ul>
            </details>
        <?php else: ?>
            <a href="/pizzacat/login">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="6" r="4" stroke="var(--main-white)" stroke-width="2"/>
                    <path d="M19.9975 18C20 17.8358 20 17.669 20 17.5C20 15.0147 16.4183 13 12 13C7.58172 13 4 15.0147 4 17.5C4 19.9853 4 22 12 22C14.231 22 15.8398 21.8433 17 21.5634"
                          stroke="var(--main-white)" stroke-width="2" stroke-linecap="round"/>
                </svg>
                User
            </a>
        <?php endif; ?>


    </li>

    <li><a href="/pizzacat/index">Home</a></li>
    <li><a href="/pizzacat/pizzas"></a>Pizza's</li>
    <li>
        <details>
            <summary>About us</summary>
            <ul>
                <li><a href="/pizzacat/locations">
                        Locations
                    </a></li>
                <li>
                    <a href="/pizzacat/aboutUs">Our History</a>
                </li>
            </ul>
        </details>
    </li>
    <li>
        <details>
            <summary>Contact us</summary>
            <ul>
                <li><a href="/pizzacat/messages">
                        Send a message
                    </a></li>
                <li>
                    <a href="/pizzacat/sollicitatie">Solliciteer</a>
                </li>
            </ul>
        </details>
    </li>
    <li><a href="<?php echo $user_id ? '/pizzacat/payment' : '/pizzacat/login'; ?>">

        <svg width="30" height="30" viewBox="0 0 42 41" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.5255 38.3387C18.3509 38.3387 19.8306 36.859 19.8306 35.0336C19.8306 33.2083 18.3509 31.7285 16.5255 31.7285C14.7002 31.7285 13.2205 33.2083 13.2205 35.0336C13.2205 36.859 14.7002 38.3387 16.5255 38.3387Z"
                      stroke="var(--main-white)" stroke-width="4" stroke-miterlimit="10"/>
                <path d="M31.3898 38.3387C33.2152 38.3387 34.6949 36.859 34.6949 35.0336C34.6949 33.2083 33.2152 31.7285 31.3898 31.7285C29.5645 31.7285 28.0847 33.2083 28.0847 35.0336C28.0847 36.859 29.5645 38.3387 31.3898 38.3387Z"
                      stroke="var(--main-white)" stroke-width="4" stroke-miterlimit="10"/>
                <path d="M0 2.00001H4.6029C5.65841 1.99815 6.68706 2.33264 7.53961 2.95494C8.39216 3.57724 9.02427 4.45499 9.34423 5.46083L14.8643 23.4744H14.051C12.9541 23.4744 11.9022 23.9102 11.1266 24.6858C10.351 25.4613 9.91527 26.5133 9.91527 27.6101C9.91985 28.704 10.3576 29.7515 11.1327 30.5233C11.9078 31.2952 12.9571 31.7285 14.051 31.7285H31.3551"
                      stroke="var(--main-white)" stroke-width="4" stroke-miterlimit="10"/>
                <path d="M13 9H39.4234V12.3051L36.1183 23.8642H16.2878" stroke="var(--main-white)"
                      stroke-width="4"
                      stroke-miterlimit="10"/>
            </svg>
            cart
        </a></li>
</ul>
<script>
    const aboutUsMenuBtn = document.querySelector('#about-us-button');
    const aboutUsMenu = document.querySelector('#about-us');

    const contactUsMenuBtn = document.querySelector('#contact-us-button');
    const contactUsMenu = document.querySelector('#contact-us');



    function toggleMenu(menuBtn, menu) {
        menuBtn.addEventListener('click', () => {
            if (menu.classList.contains('active')) {
                menuBtn.classList.remove('active')
                menu.classList.remove('active')
            } else {

                contactUsMenu.classList.remove('active')
                aboutUsMenu.classList.remove('active')
                aboutUsMenuBtn.classList.remove('active')
                contactUsMenuBtn.classList.remove('active')

                <?php if ($user_id): ?>
                cartBtn.classList.remove('active')
                cartMenu.classList.remove('active')

                userBtn.classList.remove('active')
                userMenu.classList.remove('active')
                <?php endif; ?>


                menu.classList.add('active')
                menuBtn.classList.add('active')
            }
        });
    }

    toggleMenu(aboutUsMenuBtn, aboutUsMenu);
    toggleMenu(contactUsMenuBtn, contactUsMenu)

    <?php if ($user_id): ?>

    <?php endif; ?>

    const cancelCartBtn = document.querySelector("#cart-cancel");



    const phoneNavBtn = document.querySelector('#hamburger');
    const phoneNav = document.querySelector('#phone-nav');

    toggleMenu(phoneNavBtn, phoneNav);

    const cartBtn = document.querySelector("#cart")
    const cartMenu = document.querySelector("#cart-list")

    const userBtn = document.querySelector("#user-page-button")
    const userMenu = document.querySelector("#user")
    toggleMenu(cancelCartBtn, cartMenu)
    toggleMenu(userBtn, userMenu);
    toggleMenu(cartBtn, cartMenu)


    function changeCartCount() {
        const cartCount = document.querySelector("#cart-count");
        const cartItems = document.querySelectorAll(".cart-item")
        cartCount.textContent = cartItems.length;
    }


    function updateQuantityOnServer() {
        fetch('/pizzacat/api/public/get_pizzas_from_cart.php')
            .then(res => res.json())
            .then(data => {
                if (!data.success) {
                    console.error('Failed to update cart:', data.error || data.message);
                    return;
                }

                const container = document.querySelector(".cart-item-container");
                container.innerHTML = '';

                data.pizzas.forEach(pizza => {
                    const cartItemElement = createCartItemElement(pizza);
                    container.appendChild(cartItemElement);
                });
                changeCartCount()

            })
            .catch(err => {
                console.error('Network error while updating cart:', err);
            });
    }

    updateQuantityOnServer()


    function createCartItemElement(pizza) {
        // Container
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';

        // Image container
        const imageDiv = document.createElement('div');
        imageDiv.className = 'cart-item-image';
        const img = document.createElement('img');
        img.src = `./public/Assets/pizzas/${pizza.pizza_image}`;
        img.alt = '';
        imageDiv.appendChild(img);

        // Info container
        const infoDiv = document.createElement('div');
        infoDiv.className = 'cart-item-info';

        const h3 = document.createElement('h3');
        h3.textContent = pizza.pizza_name || 'pizza';

        const p = document.createElement('p');
        p.textContent = pizza.pizza_info || 'No description';

        // Buttons container
        const buttonsDiv = document.createElement('div');
        buttonsDiv.className = 'cart-item-buttons';

        const minusBtn = document.createElement('button');
        minusBtn.textContent = '-';

        const input = document.createElement('input');
        input.type = 'number';
        input.min = 1;
        input.value = pizza.amount || 1;

        const plusBtn = document.createElement('button');
        plusBtn.textContent = '+';

        const deleteBtn = document.createElement('button');
        deleteBtn.innerHTML = `
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none"
         xmlns="http://www.w3.org/2000/svg">
        <path d="M20.5001 6H3.5" stroke="gray" stroke-width="1.2" stroke-linecap="round"></path>
        <path d="M9.5 11L10 16" stroke="gray" stroke-width="1.2" stroke-linecap="round"></path>
        <path d="M14.5 11L14 16" stroke="gray" stroke-width="1.2" stroke-linecap="round"></path>
        <path d="M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571C8.65431 4.03708 8.69575 3.91276 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697C15.5433 4.62992 15.5522 4.65651 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6"
              stroke="gray" stroke-width="1.5"></path>
        <path d="M18.3735 15.3991C18.1965 18.054 18.108 19.3815 17.243 20.1907C16.378 21 15.0476 21 12.3868 21H11.6134C8.9526 21 7.6222 21 6.75719 20.1907C5.89218 19.3815 5.80368 18.054 5.62669 15.3991L5.16675 8.5M18.8334 8.5L18.6334 11.5"
              stroke="gray" stroke-width="1.5" stroke-linecap="round"></path>
    </svg>
    `;
        deleteBtn.addEventListener('click', () => {
            const formData = new FormData();
            formData.append('pizza_id', pizza.pizza_id);

            fetch('/pizzacat/api/public/remove_pizza_from_cart.php', {
                method: 'POST',
                body: formData
            })
                .then(res => res.json())
                .then(data => {
                    if (data.success) {
                        cartItem.remove();
                        changeCartCount();
                    } else {
                        console.error('Failed to delete pizza:', data.error || data.message);
                    }
                })
                .catch(err => console.error('Network error while deleting pizza:', err));
        });


        function updateAmount(newAmount) {
            if (newAmount < 1) newAmount = 1;
            input.value = newAmount;

            fetch('/pizzacat/api/public/update_cart.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({pizza_id: pizza.pizza_id, amount: newAmount})

            })
                .then(res => res.json())
                .then(data => {
                    if (!data.success) {
                        console.error('Failed to update cart:', data.error);
                    } else {
                        changeCartCount();
                    }
                })
                .catch(err => console.error('Network error while updating cart:', err));
        }


        minusBtn.addEventListener('click', () => {
            let currentAmount = parseInt(input.value);
            if (currentAmount > 1) {
                updateAmount(currentAmount - 1);
            }
        });


        plusBtn.addEventListener('click', () => {
            let currentAmount = parseInt(input.value);
            updateAmount(currentAmount + 1);
        });


        input.addEventListener('change', () => {
            let val = parseInt(input.value);
            if (isNaN(val) || val < 1) val = 1;
            updateAmount(val);
        });

        // Append buttons
        buttonsDiv.append(minusBtn, input, plusBtn, deleteBtn);

        // Append to info section
        infoDiv.append(h3, p, buttonsDiv);

        // Assemble final cart item
        cartItem.append(imageDiv, infoDiv);

        return cartItem;
    }


</script>