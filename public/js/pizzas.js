fetch('/pizzacat/api/public/get_all_pizzas.php')
    .then(res => res.json())
    .then(data => {
        if (!data.success || !Array.isArray(data.pizzas)) {
            throw new Error("Ongeldige response van de server");
        }

        const pizzaGrid = document.querySelector('.pizza-grid');
        data.pizzas.forEach((pizza, index) => {
            console.log(pizza); // hier zie je wat je kunt gebruiken

            // Voorbeeld hoe je een pizza-grid-box dynamisch maakt:
            const box = document.createElement('div');
            box.className = 'pizza-grid-box';

            const img = document.createElement('img');
            img.src = `./public/Assets/pizzas/${pizza.pizza_image}`;
            img.alt = pizza.pizza_name;

            const content = document.createElement('div');
            content.className = 'pizza-grid-content';

            const title = document.createElement('div');
            title.className = 'pizza-grid-title';
            title.innerHTML = `<strong>${pizza.pizza_name}</strong>`;

            const desc = document.createElement('div');
            desc.className = 'pizza-grid-desc';
            desc.textContent = pizza.pizza_info;

            const button = document.createElement('button');
            button.className = 'pizza-grid-btn';
            button.setAttribute('pizza-name', pizza.pizza_name);
            button.setAttribute('voorbel', pizza.pizza_id);
            button.textContent = 'Add to Cart';

            // Pas de eventlistener aan in je pizza rendering:
            button.addEventListener('click', () => {

                openPopup(pizza);
            });

            content.appendChild(title);
            content.appendChild(desc);
            box.appendChild(img);
            box.appendChild(content);
            box.appendChild(button);
            pizzaGrid.appendChild(box);
        });




    })
    .catch(err => {
        console.error('Fout bij het laden van pizza\'s:', err);
    });

function openPopup(pizza) {
    const baseName = pizza.pizza_name.split(' (')[0];
    const preselectName = pizza.pizza_name
    document.getElementById('popup').style.display = 'flex';
    document.getElementById('popup-title').textContent = `${preselectName}`;
    document.querySelector('.popup-info').textContent = `${pizza.pizza_info}`;


    const container = document.querySelector('.pizza-options');
    container.innerHTML = '';
    let selectedBtn = preselectName;

    fetch(`/pizzacat/api/public/get_pizza_options.php?base=${encodeURIComponent(baseName)}`)
        .then(res => res.json())
        .then(data => {
            if (!data.success || !Array.isArray(data.pizzas)) {
                container.innerHTML = '<div>No options found</div>';
                return;
            }

            data.pizzas.forEach((option) => {
                const b = document.createElement('button');
                b.textContent = option.pizza_name;
                b.setAttribute("pizza_id", option.pizza_id);
                sizeChange(b);
                b.onclick = () => {
                    Array.from(container.children).forEach(child => child.classList.remove('selected'));
                    b.classList.add('selected');
                };
                container.appendChild(b);
            });
        });

    // Attach the event listener to the order button after rendering options
    const orderBtn = document.querySelector('.order-btn');
    orderBtn.onclick = function () {
        const selected = document.querySelector('.pizza-options .selected');
        const pizzaId = selected ? selected.getAttribute('pizza_id') : null;
        const pizzaName = selected ? selected.textContent : null;

        if (!pizzaId || !pizzaName) return;

        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        // Check if pizza already exists in cart
        const existing = cart.find(item => item.id === pizzaId);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({
                id: pizzaId,
                name: pizzaName,
                qty: 1
            });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        document.getElementById('popup').style.display = 'none';
        const formData = new FormData();
        formData.append('pizza_id', pizzaId);


        fetch('/pizzacat/api/public/sync_cart.php', {
            method: 'POST',
            body: formData
        })
            .then(res => res.json())
            .then(data => {
                alert(data.message || "Pizza added successfully!");
                console.log(data)

                document.getElementById('pizzaForm').reset();
            })
            .catch(err => {
                console.error("Upload failed:", err);
            });
    };
}





function sizeChange(pizza_btn) {
    pizza_btn.addEventListener('click', function () {
        const pizzaId = pizza_btn.getAttribute('pizza_id');
        fetch(`/pizzacat/api/public/get_pizza_with_ingredients.php?pizza_id=${pizzaId}`)
            .then(res => res.json())
            .then(data => {
                textChange(data.pizza)


            })
            .catch(err => console.error('Fout bij het toevoegen van de pizza:', err));
    });
}
function textChange(data) {
    document.querySelector(".pizza-name").textContent = `${data.pizza_name}`;
    const ingredientList = document.querySelector('.ingredients-list');
    ingredientList.innerHTML = ''; // Clear previous ingredients


    if (Array.isArray(data.ingredients) && data.ingredients.length > 0) {
        const ul = document.createElement('ul');
        data.ingredients.forEach(ing => {
            const li = document.createElement('li');
            li.textContent = `${ing.ingredient_name} (${ing.amount})`;
            ul.appendChild(li);
        });
        ingredientList.appendChild(ul);
    } else {
        ingredientList.textContent = 'No ingredients found.';
    }
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCountElem = document.getElementById('cart-count');
    if (cartCountElem) {
        const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
        cartCountElem.textContent = totalQty;
    }
}

function renderCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const container = document.querySelector('.cart-item-container');
    container.innerHTML = '';

    cart.forEach((item, idx) => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="cart-item-image">
                <img src="./public/Assets/pizza-logo.png" alt="">
            </div>
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <div class="cart-item-buttons">
                    <button class="cart-minus" data-idx="${idx}">-</button>
                    <input type="number" min="1" value="${item.qty}" readonly>
                    <button class="cart-plus" data-idx="${idx}">+</button>
                    <button class="cart-remove" data-idx="${idx}">
                        <svg width="20" height="20" viewBox="0 0 24 24"><path d="M3 6h18M9 6v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2V6m-6 0V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                </div>
            </div>
        `;
        container.appendChild(div);
    });

    // Add event listeners
    container.querySelectorAll('.cart-plus').forEach(btn => {
        btn.onclick = function() {
            const idx = +btn.dataset.idx;
            cart[idx].qty++;
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
            updateCartCount();
        };
    });
    container.querySelectorAll('.cart-minus').forEach(btn => {
        btn.onclick = function() {
            const idx = +btn.dataset.idx;
            if (cart[idx].qty > 1) {
                cart[idx].qty--;
            } else {
                cart.splice(idx, 1);
            }
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
            updateCartCount();
        };
    });
    container.querySelectorAll('.cart-remove').forEach(btn => {
        btn.onclick = function() {
            const idx = +btn.dataset.idx;
            cart.splice(idx, 1);
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
            updateCartCount();
        };
    });
}

// Call renderCart on page load and after cart changes
document.addEventListener('DOMContentLoaded', renderCart);
document.querySelector('#cart').addEventListener('click', renderCart);