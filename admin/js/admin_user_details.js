const pathParts = window.location.pathname.split('/');
const id = pathParts[pathParts.length - 1]; // "5"

console.log(id)
const formData = new FormData();
formData.append("user_id", id);

fetch('/pizzacat/api/admin/get_user_by_id.php', {
    method: 'POST',
    body: formData
})
    .then(response => response.json())
    .then(data => {
        if (!data.success || !Array.isArray(data.user) || data.user.length === 0) {
            console.error('User not found or invalid response:', data);
            return;
        }

        const user = data.user[0];

        const userName = document.querySelector('#userName');
        const userId = document.querySelector('#userId');
        const userAddress = document.querySelector('#userAddress');
        const userPostCode = document.querySelector('#userPostCode');

        userName.textContent = user.user_name;
        userId.textContent = `#${user.user_id}`;
        userAddress.textContent = user.address;
        userPostCode.textContent = user.postcode;
    })
    .catch(error => {
        console.error('Error fetching user:', error);
    });

fetch('/pizzacat/api/admin/get_user_orders_with_pizzas.php', {
    method: 'POST',
    body: formData
})
    .then(response => response.json())
    .then(data => {

        console.log(data)
        const ordersContainer = document.querySelector('.orders-container');
        if (data.orders && data.orders.length > 0) {
            data.orders.forEach((order, index) => {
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
        }else{
            const noOrders=document.createElement("p")
            noOrders.textContent="Sorry body no orders";
            noOrders.style.textAlign="center";
            noOrders.style.fontFamily="var(--logo-font)";
            ordersContainer.appendChild(noOrders);

        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert("Error fetching pizza details");
    });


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
    pTotalPrice.textContent = `$${order.total_price}`;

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
        const pizzaDiv = document.createElement('div');
        pizzaDiv.className = 'pizza';
        pizzaDiv.setAttribute('pizza_id', pizza.pizza_id)

        const pizzaImageDiv = document.createElement('div');
        pizzaImageDiv.className = 'pizza-image';
        const img = document.createElement('img');
        img.src = pizza.pizza_image;
        img.alt = '';
        pizzaImageDiv.appendChild(img);

        const pizzaTextDiv = document.createElement('div');
        pizzaTextDiv.className = 'pizza-text';

        const h1 = document.createElement('h1');
        h1.textContent = pizza.pizza_name;

        const pDesc = document.createElement('p');
        pDesc.textContent = pizza.pizza_info;

        const pPrice = document.createElement('p');
        pPrice.className = 'price';
        pPrice.textContent = `$${pizza.pizza_price}`;

        pizzaTextDiv.append(h1, pDesc, pPrice);

        const pizzaIdDiv = document.createElement('div');
        pizzaIdDiv.className = 'pizza-id';
        const pPizzaId = document.createElement('p');
        pPizzaId.textContent = pizza.pizza_id;
        pizzaIdDiv.appendChild(pPizzaId);

        pizzaDiv.append(pizzaImageDiv, pizzaTextDiv, pizzaIdDiv);
        orderDetails.appendChild(pizzaDiv);
    });

    details.append(summary, orderDetails);
    return details;
}


const details = document.querySelectorAll("details");

document.querySelectorAll("details").forEach((detail) => {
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
function setupModal(openButtonId, modalId, closeButtonId) {
    const openBtn = document.getElementById(openButtonId);
    const modal = document.getElementById(modalId);
    const closeBtn = document.getElementById(closeButtonId);

    openBtn.onclick = function() {
        modal.style.display = 'flex';
    };

    closeBtn.onclick = function() {
        modal.style.display = 'none';
    };

    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Call function for each button
setupModal('changeInfoBtn', 'infoModal', 'closeInfoModal');
document.getElementById('changeInfoForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.querySelector('input[name="name"]').value.trim();
    const address = document.querySelector('input[name="address"]').value.trim();
    const postcode = document.querySelector('input[name="postcode"]').value.trim();
    const pathParts = window.location.pathname.split('/');
    const id = pathParts[pathParts.length - 1]; // "5"

    // Optional: simple validation
    if (!name || !address || !postcode) {
        alert('Please fill in all fields.');
        return;
    }

    const formData = new FormData();
    formData.append('user_id', id);
    formData.append('name', name);
    formData.append('address', address);
    formData.append('postcode', postcode);

    fetch('/pizzacat/api/admin/update_user_info.php', {
        method: 'POST',
        body: formData
    })
        .then(res => res.json())
        .then(data => {
            alert(data.message || 'Update complete');
            if (data.success) {
                document.getElementById('infoModal').style.display = 'none';
                location.reload();
            }
        })
        .catch(err => {
            console.error('Error updating user info:', err);
            alert('An error occurred while updating your information.');
        });
});
function alert(message) {
    const existing = document.querySelector('.custom-alert');
    if (existing) existing.remove();


    const alertDiv = document.createElement('div');
    alertDiv.className = 'custom-alert';
    alertDiv.textContent = message;


    alertDiv.style.position = 'fixed';
    alertDiv.style.top = '50px';
    alertDiv.style.left = '50%';
    alertDiv.style.transform = 'translateX(-50%)';
    alertDiv.style.backgroundColor = 'var(--main-red)';
    alertDiv.style.color = '#fff';
    alertDiv.style.padding = '15px 30px';
    alertDiv.style.borderRadius = '5px';
    alertDiv.style.boxShadow = '0 0 10px rgba(0,0,0,0.5)';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.fontSize = '16px';
    alertDiv.style.fontFamily = 'var(--logo-font)';


    document.body.appendChild(alertDiv);


    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}