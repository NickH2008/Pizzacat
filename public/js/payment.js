document.querySelector('#payment-form').addEventListener('submit',  async function (e) {
    e.preventDefault();

    const confirmed = await confirmAlert("Are you sure you want to submit the order?");
    if (!confirmed) return;

    const email = document.getElementById('email');
    const name = document.getElementById('name');
    const deliveryType = document.querySelector('.checkboxes input[type="radio"]:checked');
    const address = document.getElementById('address');
    const postcode = document.getElementById('postcode');
    const paymentMethod = document.querySelector('.payment-methods input[type="radio"]:checked');
    const allOptions = document.querySelectorAll('.payment-methods input[type="radio"]');
    let hasError = false;
    let bank;
    if (!paymentMethod) {
        allOptions.forEach(option => {
            option.nextElementSibling.style.outline = '2px solid red'; // highlight the label
            hasError = true;
        });
        alert("Don't forget to fill in your delivery type.");
    } else {


        if (paymentMethod.value === 'ideal') {
            bank = document.querySelector('#select-bank').value;
        } else {
            bank = paymentMethod.value;
        }

        if (!bank) {  // covers empty string or null
            const bankSelect = document.querySelector('#select-bank');
            if (bankSelect) {
                bankSelect.style.borderColor = 'red';
                hasError = true;
            }
            alert("Don't forget to select your bank.");
        } else {
            // reset border color if valid
            const bankSelect = document.querySelector('#select-bank');
            if (bankSelect) {
                bankSelect.style.borderColor = '';
            }
        }

        allOptions.forEach(option => {
            option.nextElementSibling.style.outline = 'none'; // remove highlight
        });
    }

    // Sync localStorage cart to server session before fetching
    document.addEventListener('DOMContentLoaded', () => {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        fetch('/pizzacat/api/public/sync_cart.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cart })
        })
            .then(() => {
                // Now fetch the cart from the server
                fetch('/pizzacat/api/public/get_pizzas_from_cart.php')
                    .then(res => res.json())
                    .then(data => {
                        // ... your existing code to render cart ...
                    });
            });
    });


    if (email.value == '') {
        email.style.borderColor = 'red';
        hasError = true;
        alert("Don't forget to fill in your email address.");
    } else {
        email.style.borderColor = 'rgb(169, 169, 169)';
    }

    if (name.value == '') {
        name.style.borderColor = 'red';
        alert("Don't forget to fill in your full name.");
        hasError = true;
    } else {
        name.style.borderColor = 'rgb(169, 169, 169)';
    }

    if (!deliveryType) {
        const allOptions = document.querySelectorAll('.checkboxes input[type="radio"]');
        allOptions.forEach(option => {
            option.style.outline = '2px solid red';
            hasError = true;
        });

        alert("Don't forget to fill in your delivery type.");
    } else {
        const allOptions = document.querySelectorAll('.checkboxes input[type="radio"]');
        allOptions.forEach(option => {
            option.style.outline = 'none';
        });
    }

    if (address.value == '') {
        address.style.borderColor = 'red';
        alert("Don't forget to fill in your address.");
        hasError = true;
    } else {
        address.style.borderColor = 'rgb(169, 169, 169)';
    }

    if (postcode.value == '') {
        postcode.style.borderColor = 'red';
        hasError = true;
        alert("Don't forget to fill in your postcode.");
    } else {
        postcode.style.borderColor = 'rgb(169, 169, 169)';
    }

    if (hasError) {
        alert("Big error, please check your input.");
    }
    const formData = new FormData();
    formData.append('owner_email', email.value);
    formData.append('owner_name', name.value);
    formData.append('owner_adress', address.value);
    formData.append('owner_postcode', postcode.value);
    formData.append('dealType', bank);
    formData.append('status', deliveryType.value);

    fetch('/pizzacat/api/public/submit_order.php', {
        method: 'POST',
        body: formData,
    }).then(res => res.json())
        .then(data => {
            alert(data.message);
        })
        .catch(err => alert(err));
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
function confirmAlert(message) {
    return new Promise((resolve) => {

        const existing = document.querySelector('.custom-confirm-alert');
        if (existing) existing.remove();

        const overlay = document.createElement('div');
        overlay.className = 'custom-confirm-alert';
        Object.assign(overlay.style, {
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.3)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
        });

        const box = document.createElement('div');
        Object.assign(box.style, {
            backgroundColor: '#D9D9D9',
            color: '#000000',
            padding: '20px 30px',
            borderRadius: '8px',
            boxShadow: '0 0 15px rgba(0,0,0,0.7)',
            maxWidth: '300px',
            textAlign: 'center',
            fontSize: '16px',
        });

        const msg = document.createElement('div');
        msg.textContent = message;
        msg.style.marginBottom = '20px';

        const btnContainer = document.createElement('div');
        btnContainer.style.display = 'flex';
        btnContainer.style.justifyContent = 'space-around';

        const cancelBtn = document.createElement('button');
        cancelBtn.textContent = 'Cansel';
        Object.assign(cancelBtn.style, {
            padding: '8px 20px',
            backgroundColor: '#777',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            color: '#fff',
        });
        cancelBtn.onclick = () => {
            document.body.removeChild(overlay);
            resolve(false);
        };

        const okBtn = document.createElement('button');
        okBtn.textContent = 'Sure';
        Object.assign(okBtn.style, {
            padding: '8px 20px',
            backgroundColor: '#FE9B02',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            color: '#fff',
        });
        okBtn.onclick = () => {
            document.body.removeChild(overlay);
            resolve(true);
        };

        btnContainer.appendChild(cancelBtn);
        btnContainer.appendChild(okBtn);
        box.appendChild(msg);
        box.appendChild(btnContainer);
        overlay.appendChild(box);
        document.body.appendChild(overlay);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const pizzasContainer = document.querySelector('.pizzas');
    const totalPriceElem = document.querySelector('.totalprice p:last-of-type');
    let total = 0;

    if (cart.length === 0) {
        pizzasContainer.innerHTML = '<p>Your cart is empty.</p>';
        totalPriceElem.textContent = '€0.00';
        return;
    }

    cart.forEach(item => {
        // You may want to fetch price/info from the server if not stored in cart
        const pizzaDiv = document.createElement('div');
        pizzaDiv.className = 'cart-pizza';
        pizzaDiv.innerHTML = `
            <span>${item.name}</span>
            <span>Quantity: ${item.qty}</span>
        `;
        pizzasContainer.appendChild(pizzaDiv);
        // If you have price in item, add: total += item.price * item.qty;
    });

    // If you have price in cart items, show total price
    // totalPriceElem.textContent = `€${total.toFixed(2)}`;
});

document.addEventListener('DOMContentLoaded', () => {
    fetch('/pizzacat/api/public/get_pizzas_from_cart.php')
        .then(res => res.json())
        .then(data => {
            const pizzasContainer = document.querySelector('.pizzas');
            const totalPriceElem = document.querySelector('.totalprice p:last-of-type');
            let total = 0;

            if (!data.success || !Array.isArray(data.pizzas) || data.pizzas.length === 0) {
                pizzasContainer.innerHTML = '<p>Your cart is empty.</p>';
                totalPriceElem.textContent = '€0.00';
                return;
            }

            pizzasContainer.innerHTML = '';
            data.pizzas.forEach(item => {
                const pizzaDiv = document.createElement('div');
                pizzaDiv.className = 'cart-pizza';
                pizzaDiv.innerHTML = `
                    <span>${item.name}</span>
                    <span>Quantity: ${item.qty}</span>
                    <span>Price: €${parseFloat(item.price).toFixed(2)}</span>
                `;
                pizzasContainer.appendChild(pizzaDiv);
                total += item.price * item.qty;
            });

            totalPriceElem.textContent = `€${total.toFixed(2)}`;
        })
        .catch(err => {
            document.querySelector('.pizzas').innerHTML = '<p>Error loading cart.</p>';
            document.querySelector('.totalprice p:last-of-type').textContent = '€0.00';
        });
});