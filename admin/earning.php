<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Earning</title>
    <link rel="icon" href="Assets/pizza-logo-admin.png" type="image/png">
    <link rel="stylesheet" href="css/admin_main.css">
    <link rel="stylesheet" href="css/admin_header.css">
    <link rel="stylesheet" href="css/admin_footer.css">
    <link rel="stylesheet" href="css/earning.css">
</head>

<body>
<?php include __DIR__ . '/../view/partials/admin_header.php'; ?>
<main>
    <div class="incomes">
        <div class="todays_incomes">
            <p>Today’s income</p>
            <h1>50$</h1>
        </div>
        <div class="this_month_incomes">
            <p>This month’s income</p>
            <h1>50$</h1>
        </div>
        <div class="this_year_incomes">
            <p>This year’s income</p>
            <h1>50$</h1>
        </div>
        <div class="total_incomes">
            <p>Total income</p>
            <h1>50$</h1>
        </div>
    </div>
    <div class="income_chart">
        <canvas id="myChart"></canvas>
    </div>

    <div class="locations">

    </div>
</main>
<!--tutorial:-->
<!--https://www.youtube.com/watch?v=XPOSEf40SkQ&t=201s-->
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script src="js/earning.js"></script>

<?php include __DIR__ . '/../view/partials/admin_footer.php'; ?>
</body>

</html>