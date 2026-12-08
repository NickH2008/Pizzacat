fetch('/pizzacat/api/public/get_user_by_id.php')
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

fetch('/pizzacat/api/public/get_user_orders_with_pizzas.php')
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






document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('user-pizzas-container');
    if (!container) return;

    let isDown = false;
    let startX;
    let scrollLeft;

    // Mouse drag
    container.addEventListener('mousedown', (e) => {
        isDown = true;
        container.classList.add('active');
        startX = e.pageX - container.offsetLeft;
        scrollLeft = container.scrollLeft;
    });
    container.addEventListener('mouseleave', () => {
        isDown = false;
        container.classList.remove('active');
    });
    container.addEventListener('mouseup', () => {
        isDown = false;
        container.classList.remove('active');
    });
    container.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - container.offsetLeft;
        const walk = (x - startX) * 2;
        container.scrollLeft = scrollLeft - walk;
    });


    let touchStartX = 0;
    let touchScrollLeft = 0;
    container.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].pageX - container.offsetLeft;
        touchScrollLeft = container.scrollLeft;
    });
    container.addEventListener('touchmove', (e) => {
        e.preventDefault(); // prevent vertical scroll while dragging horizontally
        const x = e.touches[0].pageX - container.offsetLeft;
        const walk = (x - touchStartX) * 2;
        container.scrollLeft = touchScrollLeft - walk;
    });

    // Mouse wheel horizontal scroll
    container.addEventListener('wheel', (e) => {
        // Scroll horizontally instead of vertically
        e.preventDefault();
        container.scrollLeft += e.deltaY*5;
    });
});






document.addEventListener('DOMContentLoaded', function () {
    fetch('/pizzacat/api/public/get_user_pizzas.php')
        .then(response => response.json())
        .then(data => {
            const container = document.getElementById('user-pizzas-container');
            if (!container) return;

            if (data.success && Array.isArray(data.pizzas) && data.pizzas.length > 0) {
                container.innerHTML = ''; // Clear container

                data.pizzas.forEach(pizza => {
                    const pizzaElem = createPizzaElement(pizza);
                    container.appendChild(pizzaElem);
                });
            } else {
                container.textContent = 'No discounted pizzas found.';
            }
        })
        .catch(() => {
            const container = document.getElementById('discounted-pizzas');
            if (container) container.textContent = 'Error loading discounted pizzas.';
        });
});

function createPizzaElement(pizza) {
    const box = document.createElement('div');
    box.className = 'pizza-grid-box';

    const img = document.createElement('img');
    img.src = `./public/Assets/pizzas/${pizza.pizza_image}`;
    img.alt = pizza.pizza_name || 'Pizza';
    box.appendChild(img);

    const content = document.createElement('div');
    content.className = 'pizza-grid-content';

    const title = document.createElement('div');
    title.className = 'pizza-grid-title';
    const strong = document.createElement('strong');
    strong.textContent = pizza.pizza_name;
    title.appendChild(strong);
    content.appendChild(title);

    const desc = document.createElement('div');
    desc.className = 'pizza-grid-desc';
    desc.textContent = pizza.pizza_info;
    content.appendChild(desc);

    const discount = document.createElement('div');
    discount.className = 'pizza-discount';
    discount.textContent = pizza.discont_name || '';
    content.appendChild(discount);

    box.appendChild(content);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pizza-grid-btn';
    btn.textContent = 'Order';
    box.appendChild(btn);
    btn.addEventListener('click', () => {


        const formData = new FormData();
        formData.append('pizza_id', pizza.pizza_id);

        // Send request
        fetch('/pizzacat/api/public/sync_cart.php', {
            method: 'POST',
            body: formData
        })
            .then(res => res.json())
            .then(data => {
                alert(data.message || "Pizza added successfully!");

                updateQuantityOnServer()
            })
            .catch(err => {
                console.error("Upload failed:", err);
            });

    })

    return box;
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
        img.src = `/pizzacat/public/Assets/pizzas/${pizza.pizza_image}`;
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
setupModal('changePasswordBtn', 'passwordModal', 'closeModal');

document.getElementById('changeInfoForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.querySelector('input[name="name"]').value.trim();
    const address = document.querySelector('input[name="address"]').value.trim();
    const postcode = document.querySelector('input[name="postcode"]').value.trim();

    // Optional: simple validation
    if (!name || !address || !postcode) {
        alert('Please fill in all fields.');
        return;
    }

    const formData = new FormData();
    formData.append('name', name);
    formData.append('address', address);
    formData.append('postcode', postcode);

    fetch('/pizzacat/api/public/update_user_info.php', {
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

document.getElementById('changePasswordForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Get values
    const oldPassword = document.querySelector('input[name="old_password"]').value;
    const newPassword = document.querySelector('input[name="new_password"]').value;
    const confirmNewPassword = document.querySelector('input[name="confirm_new_password"]').value;

    // Basic validation
    if (newPassword !== confirmNewPassword) {
        alert("New passwords do not match.");
        return;
    }

    // Build FormData manually
    const formData = new FormData();
    formData.append('old_password', oldPassword);
    formData.append('new_password', newPassword);
    formData.append('confirm_new_password', confirmNewPassword);

    fetch('/pizzacat/api/public/change_password.php', {
        method: 'POST',
        body: formData
    })
        .then(res => res.json())
        .then(data => {
            alert(data.message || 'Password changed successfully.');
            if (data.success) {
                document.getElementById('infoModal').style.display = 'none';
                // Optional: reset form
                document.getElementById('changePasswordForm').reset();
            }else {
                console.error('Error:', data);
            }
        })
        .catch(err => {
            console.error('Error changing password:', err);
            alert('An error occurred while changing your password.');
        });
});
document.getElementById('changeEmailForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const oldEmail = document.querySelector('input[name="old_email"]').value.trim();
    const newEmail = document.querySelector('input[name="new_email"]').value.trim();

    if (!oldEmail || !newEmail) {
        alert('Please fill in both old and new email.');
        return;
    }

    // Basic email format validation (optional)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(oldEmail) || !emailRegex.test(newEmail)) {
        alert('Please enter valid email addresses.');
        return;
    }

    const formData = new FormData();
    formData.append('old_email', oldEmail);
    formData.append('new_email', newEmail);

    fetch('/pizzacat/api/public/change_email.php', {
        method: 'POST',
        body: formData
    })
        .then(res => res.json())
        .then(data => {
            alert(data.message);
            if (data.success) {
                document.getElementById('infoModal').style.display = 'none';
                document.getElementById('changeEmailForm').reset();
            }else {
                console.error('Error:', data);
            }
        })
        .catch(err => {
            console.error('Error changing email:', err);
            alert('An error occurred while changing your email.');
        });
});

