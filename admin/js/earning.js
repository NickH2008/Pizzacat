const earningsByRestaurant = {};
fetch('/pizzacat/api/admin/get_all_orders.php')
    .then(res => res.json())
    .then(data => {
        if (!data.success || !Array.isArray(data.orders)) {
            console.log("Fetched data:", data);
            throw new Error("Invalid response from server");
        }
        // console.log(data)

        const orders = data.orders;
        const uniqueRestaurantIds = [...new Set(orders.map(o => o.restaurant_id))];
        console.log(uniqueRestaurantIds);


        let totalEarnings = 0;
        let yearEarnings = 0;
        let monthEarnings = 0;
        let todayEarnings = 0;

        let date = [];
        let price = [];

        const now = new Date();
        const thisYear = now.getFullYear();
        const thisMonth = now.getMonth(); // 0 = January

        const today = new Date(now);
        today.setHours(0, 0, 0, 0);


        data.orders.forEach(order => {

            const rid = order.restaurant_id;
            if (!earningsByRestaurant[rid]) {
                earningsByRestaurant[rid] = {
                    totalEarnings: 0,
                    yearEarnings: 0,
                    monthEarnings: 0,
                    todayEarnings: 0,
                    dates: [],
                    prices: []
                };
            }


            date.push(order.date);
            price.push(parseFloat(order.total_price));

            const orderDate = new Date(order.date);
            const orderYear = orderDate.getFullYear();
            const orderMonth = orderDate.getMonth();

            const orderPrice = parseFloat(order.total_price);
            if (!isNaN(orderPrice)) {
                totalEarnings += orderPrice;

                earningsByRestaurant[rid].totalEarnings += orderPrice;
                earningsByRestaurant[rid].dates.push(order.date);
                earningsByRestaurant[rid].prices.push(orderPrice);


                if (orderYear === thisYear) {
                    yearEarnings += orderPrice;
                    earningsByRestaurant[rid].yearEarnings += orderPrice;

                    if (orderMonth === thisMonth) {
                        monthEarnings += orderPrice;
                        earningsByRestaurant[rid].monthEarnings += orderPrice;

                        const orderDateOnly = new Date(orderDate);
                        orderDateOnly.setHours(0, 0, 0, 0);

                        if (orderDateOnly.getTime() === today.getTime()) {
                            todayEarnings += orderPrice;
                            earningsByRestaurant[rid].todayEarnings += orderPrice;
                        }
                    }
                }
            }
        });

        // console.log(earningsByRestaurant);


        const todaysIncomes = document.querySelector(".todays_incomes h1");
        const thisMonthIncomes = document.querySelector(".this_month_incomes h1");
        const thisYearIncomes = document.querySelector(".this_year_incomes h1");
        const totalIncomes = document.querySelector(".total_incomes h1");

        todaysIncomes.textContent = `€ ${todayEarnings.toFixed(1)}`;
        thisMonthIncomes.textContent = `€ ${monthEarnings.toFixed(1)}`;
        thisYearIncomes.textContent = `€ ${yearEarnings.toFixed(1)}`;
        totalIncomes.textContent = `€ ${totalEarnings.toFixed(1)}`;



        const ctx = document.getElementById('myChart');
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: date,
                datasets: [{
                    label: '# of earnings',
                    data: price,
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.2
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
        return earningsByRestaurant;
    }).then(earningsByRestaurant => {
    fetch('/pizzacat/api/admin/get_all_locations.php')
        .then(res => res.json())
        .then(data => {
            if (!data.success || !Array.isArray(data.locations)) {
                throw new Error("Invalid response from server");
            }

            const locationSet = document.querySelector('.locations');

            data.locations.forEach((location) => {
                const locationElement = createLocationElement(location);
                locationSet.appendChild(locationElement);
            });
        })
        .catch(err => {
            console.error('Failed to load locations:', err);
        });
})

    .catch(err => {
        console.error('Failed to load orders:', err);
    });

function createLocationElement(location) {
    const locationDiv = document.createElement("div");
    locationDiv.className = "location";

    const title = document.createElement("h2");
    title.textContent = location.restaurant_name;

    const streetP = document.createElement("p");
    streetP.textContent = location.restaurant_address;

    const postcodeP = document.createElement("p");
    postcodeP.textContent = location.restaurant_postcode;

    const locationEarning = document.createElement('canvas');

    const restaurantId = location.restaurant_id;
    const earningData = earningsByRestaurant[restaurantId];


    locationDiv.appendChild(title);
    locationDiv.appendChild(streetP);
    locationDiv.appendChild(postcodeP);
    locationDiv.appendChild(locationEarning);

    if (earningData) {
        new Chart(locationEarning, {
            type: 'bar',
            data: {
                labels: earningData.dates,
                datasets: [{
                    label: 'Earnings',
                    data: earningData.prices,
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.2
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });

        const earnings = document.createElement("div");
        earnings.className = "earnings";

        const totalEarnings = document.createElement('p');
        totalEarnings.textContent = `Total: €${earningData.totalEarnings.toFixed(2)}`;

        const yearEarnings = document.createElement('p');
        yearEarnings.textContent = `Year: €${earningData.yearEarnings.toFixed(2)}`;

        const monthEarnings = document.createElement('p');
        monthEarnings.textContent = `Month: €${earningData.monthEarnings.toFixed(2)}`;

        const todayEarnings = document.createElement('p');
        todayEarnings.textContent = `Today: €${earningData.todayEarnings.toFixed(2)}`;

        earnings.append(totalEarnings, yearEarnings, monthEarnings, todayEarnings);
        locationDiv.appendChild(earnings);

    } else {
        const noDataMsg = document.createElement('p');
        noDataMsg.textContent = 'No earnings data available.';
        locationDiv.appendChild(noDataMsg);
    }

    return locationDiv;
}

