let ORERS = [];
fetch('/pizzacat/api/admin/get_all_orders_with_pizzas.php')
    .then(res => res.json())
    .then(data => {
        if (!data.success || !Array.isArray(data.orders)) {
            console.log("Fetched data:", data);
            throw new Error("Invalid response from server");
        }
        ORERS=data.orders;
        appendOrders(ORERS);
    })
    .catch(err => {
        console.error('Failed to load orders:', err);
    });

function appendOrders(orderList) {
    const ordersContainer = document.querySelector('.orders-container');
    ordersContainer.innerHTML = "";
    orderList.forEach(order => {
        const orderDiv = createOrderElement(order);
        ordersContainer.appendChild(orderDiv);


        const detail = orderDiv;
        const content = detail.querySelector(".order-details");
        content.style.height = "0px";

        detail.addEventListener("toggle", () => {
            if (detail.open) {
                content.style.height = content.scrollHeight + "px";
                content.addEventListener("transitionend", function handler() {
                    content.style.height = "auto";
                    content.removeEventListener("transitionend", handler);
                });
            } else {
                content.style.height = content.scrollHeight + "px";
                requestAnimationFrame(() => {
                    content.style.height = "0px";
                });
            }
        });
    });
}

function createOrderElement(order) {
    const details = document.createElement('details');

    const summary = document.createElement('summary');
    summary.className = 'order-summary';

    const pOrderId = document.createElement('p');
    pOrderId.className = 'order_id';
    pOrderId.textContent = `#${order.order_id}`;

    const pUser = document.createElement('p');
    pUser.className = 'order_user';
    pUser.textContent = order.owner_name;

    const pDate = document.createElement('p');
    pDate.className = 'order_date';
    pDate.textContent = order.date;

    const pTotalPrice = document.createElement('p');
    pTotalPrice.className = 'order_total_price';
    pTotalPrice.textContent = `€${order.total_price}`;

    const pDealType = document.createElement('p');
    pDealType.className = 'order_deal_type';
    pDealType.textContent = order.dealType;

    const divTriangle = document.createElement('div');
    divTriangle.className = 'triangle';

    summary.append(pOrderId, pUser, pDate, pTotalPrice, pDealType, divTriangle);

    const orderInfo = document.createElement("div");
    orderInfo.className = "orderInfo";

    const userInfo = document.createElement("div");
    userInfo.className = "userInfo";


    const pUserName = document.createElement('h3');
    pUserName.textContent = `User name: ${order.user_name}`;
    const pUserId = document.createElement('p');
    pUserId.textContent = `user Id: ${order.user_id}`;
    userInfo.append(pUserName, pUserId);


    const ownerInfo = document.createElement("div");
    ownerInfo.className = "ownerInfo";
    const orderedBy = document.createElement("h2");
    orderedBy.textContent = `Ordered By :`;
    const pOwnerName = document.createElement('p');
    pOwnerName.textContent = `name: ${order.owner_name}`;
    const pOwnerAdress = document.createElement('p');
    pOwnerAdress.textContent = `address: ${order.owner_adress}`;
    const pOwnerPostCode = document.createElement('p');
    pOwnerPostCode.textContent = `postcode: ${order.owner_postcode}`;
    const pOwnerEmail = document.createElement('p');
    pOwnerEmail.textContent = `email: ${order.owner_email}`;

    ownerInfo.append(orderedBy, pOwnerName, pOwnerAdress, pOwnerPostCode, pOwnerEmail);

    orderInfo.append(userInfo, ownerInfo)


    const orderDetails = document.createElement('div');
    orderDetails.className = 'order-details';

    orderDetails.appendChild(orderInfo);
    // Loop over pizzas array to create multiple pizza blocks
    order.pizzas.forEach(pizza => {
        console.log(pizza);
        const pizzaDiv = document.createElement('div');
        pizzaDiv.className = 'pizza';
        pizzaDiv.setAttribute('pizza_id', pizza.pizza_id)

        const pizzaImageDiv = document.createElement('div');
        pizzaImageDiv.className = 'pizza-image';
        const img = document.createElement('img');
        img.src = `../public/Assets/pizzas/${pizza.pizza_image}`;
        img.alt = pizza.pizza_name;
        pizzaImageDiv.appendChild(img);

        const pizzaTextDiv = document.createElement('div');
        pizzaTextDiv.className = 'pizza-text';

        const h1 = document.createElement('h1');
        h1.textContent = pizza.pizza_name;

        const pDesc = document.createElement('p');
        pDesc.textContent = pizza.pizza_info;

        const pPrice = document.createElement('p');
        pPrice.className = 'price';
        pPrice.textContent = `€${pizza.pizza_price}`;

        pizzaTextDiv.append(h1, pDesc, pPrice);

        const pizzaIdDiv = document.createElement('div');
        pizzaIdDiv.className = 'pizza-id';
        // const pPizzaId = document.createElement('p');
        // pPizzaId.textContent = `pizza id: ${pizza.pizza_id}`;
        const pPizzaAmount = document.createElement('p');
        pPizzaAmount.textContent = `x ${pizza.amont}`;
        pizzaIdDiv.append(pPizzaAmount);

        pizzaDiv.append(pizzaImageDiv, pizzaTextDiv, pizzaIdDiv);
        orderDetails.appendChild(pizzaDiv);
    });

    details.append(summary, orderDetails);
    return details;
}

function get_data(query) {
    query = query.trim();

    if (query === "") {
        appendOrders(ORERS);
        return;
    }

    const form = new FormData();
    form.append('search', query);

    const ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function() {
        if (ajax.readyState === 4) {
            if (ajax.status === 200) {
                try {
                    const data = JSON.parse(ajax.responseText);
                    if (data.success && Array.isArray(data.orders)) {
                        appendOrders(data.orders);
                    } else {
                        appendOrders([]);
                    }
                } catch {
                    appendOrders([]);
                }
            } else {
                console.error("Search failed:", ajax.status);
            }
        }
    };

    ajax.open('POST', '../api/admin/search_orders_with_pizzas.php', true);
    ajax.send(form);
}
