document.addEventListener('DOMContentLoaded', () => {
    const creditCardRadio = document.getElementById('method1');
    const bankOptions = document.getElementById('bank-options');

    creditCardRadio.addEventListener('change', () => {
        if (creditCardRadio.checked) {
            bankOptions.style.display = 'block';
        }
    });

    document.querySelectorAll('input[name="payment-method"]').forEach(radio => {
        if (radio.id !== 'method1') {
            radio.addEventListener('change', () => {
                bankOptions.style.display = 'none';
            });
        }
    });

    const pizzaContainer = document.querySelector('.pizzas');
    const totalPriceElement = document.querySelector('.totalprice p:last-of-type');

    function updateQuantityOnServer(pizzaId, amount) {
        fetch('/pizzacat/api/public/update_cart.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({pizza_id: pizzaId, amount: amount})
        })
            .then(res => res.json())
            .then(data => {
                if (!data.success) {
                    console.error('Failed to update cart:', data.error);
                }
            })
            .catch(err => console.error('Network error:', err));
    }


    function updateTotalPrice() {
        let total = 0;
        document.querySelectorAll('.pizzas .item').forEach(item => {
            const amount = parseInt(item.querySelector('.pizza_amount').value);
            const price = parseFloat(item.dataset.price);
            total += price * amount;
        });
        totalPriceElement.textContent = `$${total.toFixed(2)}`;
    }

    function createElement(data, updateTotalCallback) {
        const pizzaDiv = document.createElement('div');
        pizzaDiv.className = 'item';
        pizzaDiv.dataset.price = data.price;

        const pizzaImage = document.createElement('img');
        pizzaImage.src = `./public/Assets/pizzas/${data.pizza_image}`;
        pizzaImage.alt = data.pizza_name;

        const textDiv = document.createElement('div');
        textDiv.className = 'item_text';

        const pizzaName = document.createElement('h2');
        pizzaName.textContent = data.pizza_name;

        const pizzaInfo = document.createElement('p');
        pizzaInfo.textContent = data.pizza_info;

        const amountDiv = document.createElement('div');
        amountDiv.className = 'quantity-control';

        const minusBtn = document.createElement('button');
        minusBtn.classList.add('stop');
        minusBtn.textContent = '-';

        const input = document.createElement('input');
        input.type = 'number';
        input.value = data.amount || 1;
        input.setAttribute('readonly', 'true');
        input.className = 'pizza_amount';
        input.min = 1;

        const plusBtn = document.createElement('button');
        plusBtn.textContent = '+';

        const priceTag = document.createElement('span');
        priceTag.className = 'quantity';
        priceTag.textContent = `$${parseFloat(data.price).toFixed(2)}`;

        amountDiv.append(minusBtn, input, plusBtn, priceTag);
        textDiv.append(pizzaName, pizzaInfo, amountDiv);
        pizzaDiv.append(pizzaImage, textDiv);


        function updateButtonUI() {
            const amt = parseInt(input.value);

            if (amt === 1) {
                minusBtn.classList.add('remove');
                minusBtn.classList.remove('stop');
                minusBtn.innerHTML = `
                    <svg width="40%" height="40%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20.5001 6H3.5" stroke="var(--main-white)" stroke-width="1.2" stroke-linecap="round"/>
                        <path d="M9.5 11L10 16" stroke="var(--main-white)" stroke-width="1.2" stroke-linecap="round"/>
                        <path d="M14.5 11L14 16" stroke="var(--main-white)" stroke-width="1.2" stroke-linecap="round"/>
                        <path d="M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571C8.65431 4.03708 8.69575 3.91276 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697C15.5433 4.62992 15.5522 4.65651 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6" stroke="var(--main-white)" stroke-width="1.5"/>
                        <path d="M18.3735 15.3991C18.1965 18.054 18.108 19.3815 17.243 20.1907C16.378 21 15.0476 21 12.3868 21H11.6134C8.9526 21 7.6222 21 6.75719 20.1907C5.89218 19.3815 5.80368 18.054 5.62669 15.3991L5.16675 8.5M18.8334 8.5L18.6334 11.5" stroke="var(--main-white)" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>`;
                minusBtn.onclick = () => {
                    fetch('/pizzacat/api/public/remove_pizza_from_cart.php', {
                        method: 'POST',
                        body: new URLSearchParams({pizza_id: data.pizza_id})
                    })
                        .then(res => res.json())
                        .then(result => {
                            if (result.success) {
                                pizzaDiv.remove();
                                updateTotalCallback();
                            } else {
                                console.error('Remove failed:', result.error);
                            }
                        })
                        .catch(err => console.error('Network error:', err));

                };
            } else {
                minusBtn.classList.remove('remove');
                minusBtn.classList.add('stop');
                minusBtn.textContent = '-';
                minusBtn.onclick = () => {
                    input.value = amt - 1;
                    updateQuantityOnServer(data.pizza_id, input.value);
                    updateButtonUI();
                    updateTotalCallback();
                };
            }
        }


        minusBtn.onclick = () => {
            let amt = parseInt(input.value);
            if (amt > 1) {
                input.value = amt - 1;
                updateQuantityOnServer(data.pizza_id, input.value);
                updateButtonUI();
                updateTotalCallback();
            }
        };

        plusBtn.onclick = () => {
            input.value = parseInt(input.value) + 1;
            updateQuantityOnServer(data.pizza_id, input.value);
            updateButtonUI();
            updateTotalCallback();
        };


        input.addEventListener('change', () => {
            let val = parseInt(input.value);
            if (isNaN(val) || val < 1) val = 1;
            input.value = val;
            updateQuantityOnServer(data.pizza_id, val);
            updateButtonUI();
            updateTotalCallback();
        });

        updateButtonUI();

        return pizzaDiv;
    }


    fetch('/pizzacat/api/public/get_pizzas_from_cart.php')
        .then(res => res.json())
        .then(data => {
            if (!data.success || !Array.isArray(data.pizzas)) {
                throw new Error("Invalid response from server");
            }

            pizzaContainer.innerHTML = '';
            data.pizzas.forEach(pizza => {
                const pizzaDiv = createElement(pizza, updateTotalPrice);
                pizzaContainer.appendChild(pizzaDiv);
            });

            updateTotalPrice();
        })
        .catch(err => {
            console.error('Failed to load orders:', err);
        });
});
