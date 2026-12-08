<?php
session_start();

if (!isset($_SESSION['user_id'])||!isset($_SESSION['user_role']) || $_SESSION['user_role'] !== 'admin') {
    header('Location: /pizzacat/admin/login');
    exit;
}
?>
<header>
    <nav>
        <div class="logo">

            <img src="./Assets/pizza-logo-admin.png" alt="">
            <p>
Catmin
            </p>
        </div>
        <div class="nav-menu">
            <ul class="nav-list">
                <li><a href="/pizzacat/admin/pizzas">Pizza’s</a></li>
                <li><a id="Dashboard-button">Dashboard</a>


                    <ul class="menu-list" id="Dashboard">
                        <li><a href="/pizzacat/admin/earning">
                                Earnings
                            </a></li>
                        <li>
                            <a href="/pizzacat/admin/orders">Orders</a>
                        </li>
                    </ul>


                </li>
                <li><a id="users-button" href="/pizzacat/admin/users">Users</a></li>
                <li><a id="profile-button">
                        <svg width="42" height="41" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="6" r="4" stroke="var(--main-white)" stroke-width="2"/>
                            <path d="M19.9975 18C20 17.8358 20 17.669 20 17.5C20 15.0147 16.4183 13 12 13C7.58172 13 4 15.0147 4 17.5C4 19.9853 4 22 12 22C14.231 22 15.8398 21.8433 17 21.5634"
                                  stroke="var(--main-white)" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </a>
                </li>

            </ul>
        </div>
    </nav>
</header>
<ul class="menu-list" id="profile-menu">
    <li><a href="/pizzacat/admin/adminSettings">
            <svg width="30" height="30" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M21.7587 45.7001C20.6485 45.7001 19.7015 44.8823 19.5207 43.7673C19.3542 42.8653 18.7162 42.1282 17.8579 41.8468C17.1586 41.6023 16.4749 41.3141 15.8106 40.9837C15.0202 40.5721 14.072 40.6338 13.3393 41.1439C12.4526 41.7928 11.2346 41.6924 10.4622 40.9066L7.45783 37.8486C6.64928 37.0255 6.54422 35.728 7.20948 34.7814C7.72254 34.0184 7.79644 33.0347 7.40331 32.2012C7.14428 31.6223 6.91579 31.0295 6.71886 30.4256C6.43678 29.474 5.6582 28.7612 4.69878 28.576C3.54184 28.3879 2.68772 27.3765 2.67874 26.1838V22.3583C2.67259 20.9837 3.64801 19.808 4.98046 19.5839C5.99128 19.3881 6.83534 18.6834 7.2216 17.7127C7.33668 17.4394 7.45783 17.1681 7.58503 16.8989C8.09874 15.8922 8.02779 14.6797 7.40027 13.7422C6.61554 12.6321 6.73603 11.1069 7.68495 10.1386L9.8928 7.89137C10.9817 6.7826 12.6991 6.63911 13.9511 7.55228L14.0207 7.6016C14.9556 8.24205 16.1452 8.35806 17.1826 7.90987C18.2923 7.5033 19.1103 6.53266 19.3359 5.35435L19.3663 5.24954C19.6154 3.68962 20.939 2.54362 22.4918 2.54297H25.1569C26.7514 2.54223 28.1122 3.71613 28.3731 5.31736L28.4216 5.53314C28.6356 6.66192 29.4112 7.59612 30.4689 7.99926C31.4883 8.44462 32.6606 8.32831 33.5764 7.691L33.7276 7.58002C35.0121 6.63778 36.7783 6.7827 37.8981 7.9222L39.9301 9.99374C40.9487 11.0362 41.0767 12.6754 40.233 13.8686C39.572 14.8659 39.4878 16.1475 40.0118 17.2256L40.1423 17.5339C40.5666 18.5866 41.4851 19.3496 42.5832 19.5623C44.0186 19.8006 45.0741 21.0602 45.0787 22.5401V25.9711C45.0784 27.2763 44.1509 28.3898 42.886 28.6037C41.8458 28.8069 40.9984 29.5735 40.6781 30.6013C40.5368 31.0122 40.3793 31.4234 40.2057 31.8343C39.8015 32.7376 39.8913 33.79 40.4421 34.6087C41.1686 35.6377 41.0558 37.0511 40.1755 37.9472L37.356 40.8203C36.5496 41.6409 35.2779 41.7466 34.3517 41.07C33.5782 40.532 32.5765 40.4729 31.7471 40.9158C31.156 41.2139 30.5493 41.4784 29.93 41.7081C29.0636 42.0123 28.425 42.767 28.2582 43.6841C28.0814 44.8379 27.1095 45.6915 25.9624 45.7001H21.7587Z" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                <path fill-rule="evenodd" clip-rule="evenodd" d="M30.693 24.1216C30.693 28.0941 27.4727 31.3144 23.5001 31.3144C19.5275 31.3144 16.3073 28.0941 16.3073 24.1216C16.3073 20.149 19.5275 16.9287 23.5001 16.9287C27.4727 16.9287 30.693 20.149 30.693 24.1216Z" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Settings
        </a></li>
    <li>
        <a href="/pizzacat/admin/logout">
            <svg width="30" height="30" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.6377 2H29.2077C30.079 2 30.9145 2.42143 31.5306 3.17157C32.1466 3.92172 32.4927 4.93913 32.4927 6V34C32.4927 35.0609 32.1466 36.0783 31.5306 36.8284C30.9145 37.5786 30.079 38 29.2077 38H22.6377M14.4252 30L22.6377 20M22.6377 20L14.4252 10M22.6377 20H2.92773" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Log uit
        </a>
    </li>
</ul>
<script>
    const dashboardMenuBtn = document.querySelector('#Dashboard-button');
    const dashboardMenu = document.querySelector('#Dashboard');

    const profileMenuBtn = document.querySelector('#profile-button');
    const profileMenu = document.querySelector('#profile-menu');


    function toggleMenu(menuBtn, menu) {
        menuBtn.addEventListener('click', () => {
            if (menu.classList.contains('active')) {
                menuBtn.classList.remove('active')
                menu.classList.remove('active')
            } else {





                menu.classList.add('active')
                menuBtn.classList.add('active')
            }
        });
    }

    toggleMenu(dashboardMenuBtn, dashboardMenu);
    toggleMenu(profileMenuBtn, profileMenu);

    </script>