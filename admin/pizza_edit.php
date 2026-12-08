<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PizzaEdit</title>
    <link rel="icon" href="Assets/pizza-logo-admin.png" type="image/png">
    <link rel="stylesheet" href="css/admin_main.css">
    <link rel="stylesheet" href="css/admin_header.css">
    <link rel="stylesheet" href="css/admin_footer.css">
    <link rel="stylesheet" href="css/admin_pizzas.css">
</head>

<body>
    <?php include __DIR__ . '/../view/partials/admin_header.php'; ?>
    <main>
        <form action="search.php" method="GET">
            <input type="text" name="search" placeholder="Search..." oninput="get_data(this.value)">
            <div>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15.7955 15.8111L21 21M18 10.5C18 14.6421 14.6421 18 10.5 18C6.35786 18 3 14.6421 3 10.5C3 6.35786 6.35786 3 10.5 3C14.6421 3 18 6.35786 18 10.5Z" stroke="var(--text-color)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                </svg>
            </div>
        </form>

        <div class="pizzas-container">
            <div class="pizza">
            <div class="pizza-image">
                <img src="./Assets/pizza-logo-admin.png" alt="">
            </div>
                <div class="pizza-text">
                    <h1>Pizza</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quasi.</p>
                    <p class="price">$98.99</p>
                </div>
                <div class="pizza-id">
                    <p>151616186161</p>
                    <div class="edits">

                        <svg  viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15.25 12.6665V15.8332C15.25 16.2531 15.0832 16.6558 14.7863 16.9528C14.4893 17.2497 14.0866 17.4165 13.6667 17.4165H2.58333C2.16341 17.4165 1.76068 17.2497 1.46375 16.9528C1.16681 16.6558 1 16.2531 1 15.8332V4.74984C1 4.32991 1.16681 3.92718 1.46375 3.63025C1.76068 3.33332 2.16341 3.1665 2.58333 3.1665H5.75" stroke="#686868" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M9.3125 12.508L16.8333 4.90801L13.5083 1.58301L5.9875 9.10384L5.75 12.6663L9.3125 12.508Z" stroke="#686868" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>



                        <svg  viewBox="0 0 21 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.25 10.375V17.125M12.75 10.375V17.125M1.5 5.875H19.5M3.75 5.875V18.25C3.75 20.114 5.26104 21.625 7.125 21.625H13.875C15.739 21.625 17.25 20.114 17.25 18.25V5.875H3.75ZM7.125 3.625C7.125 2.38236 8.13236 1.375 9.375 1.375H11.625C12.8677 1.375 13.875 2.38236 13.875 3.625V5.875H7.125V3.625Z" stroke="#686868" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>

                    </div>
                </div>
            </div>
        </div>

    </main>




    <?php include __DIR__ . '/../view/partials/admin_footer.php'; ?>
</body>

</html>