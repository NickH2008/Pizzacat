fetch('/pizzacat/api/public/get_all_pizzas.php')
    .then(res => res.json())
    .then(data => {
        if (!data.success || !Array.isArray(data.pizzas)) {
            throw new Error("Ongeldige response van de server");
        }

        const pizzaGrid = document.querySelector('.pizza-grid');
        data.pizzas.forEach((pizza, index) => {
            const pizzaElement = createPizzaElement(pizza);
            pizzaGrid.appendChild(pizzaElement);
        });

    })
    .catch(err => {
        console.error('Fout bij het laden van pizza\'s:', err);
    });
function createPizzaElement(pizza) {
    const box = document.createElement('div');
    box.className = 'pizza-grid-box';
    box.setAttribute("pizza_category", pizza.category);
    if (pizza.category=="vegan") {

        const span = document.createElement('span');
        span.className = 'pizza-category';
        span.textContent = pizza.category;
        span.style.backgroundColor = "green";
        box.appendChild(span);

        box.style.border= `2px solid Green`;
    }else if (pizza.category=="vegetarian") {

        const span = document.createElement('span');
        span.className = 'pizza-category';
        span.style.backgroundColor = "lightgreen";
        span.textContent = pizza.category;
        box.appendChild(span);
        box.style.border= `2px solid lightgreen`;
    }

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
        openPopup(pizza)
        const pizzaId = pizza.pizza_id;
        fetch(`/pizzacat/api/public/get_pizza_with_ingredients.php?pizza_id=${pizzaId}`)
            .then(res => res.json())
            .then(data => {
                if (!data.success || !data.pizza) {
                    console.error('No pizza data found');
                    return;
                }
                const ingredientList = document.querySelector('.ingredients-list');
                ingredientList.innerHTML = '';

                if (Array.isArray(data.pizza.ingredients) && data.pizza.ingredients.length > 0) {
                    const ul = document.createElement('ul');
                    data.pizza.ingredients.forEach(ing => {
                        const li = document.createElement('li');

                        const nameSpan = document.createElement('span');
                        nameSpan.textContent = ing.ingredient_name;
                        nameSpan.className = 'ingredient-name'; // optional for styling

                        const amountSpan = document.createElement('span');
                        amountSpan.textContent = `×${ing.amount}`;
                        amountSpan.className = 'ingredient-amount'; // optional for styling

                        li.appendChild(nameSpan);
                        li.appendChild(amountSpan);

                        ul.appendChild(li);
                    });
                    ingredientList.appendChild(ul);
                } else {
                    ingredientList.textContent = 'No ingredients found.';
                }
            })
            .catch(err => console.error('Fout bij het toevoegen van de pizza:', err));

    })

    return box;
}
function openPopup(pizza) {
    const baseName = pizza.pizza_name.split(' (')[0];
    const preselectName = pizza.pizza_name;

    document.getElementById('popup').style.display = 'flex';
    document.getElementById('popup-title').textContent = preselectName;
    document.getElementById('pizza-info').textContent = pizza.pizza_info;

    const orderBtn = document.querySelector('.order-btn');

    const container = document.querySelector('.pizza-options');
    container.innerHTML = '';

    fetch(`/pizzacat/api/public/get_pizza_options.php?base=${baseName}`)
        .then(res => res.json())
        .then(data => {
            if (!data.success || !Array.isArray(data.pizzas)) {
                container.innerHTML = '<div>No options found</div>';
                return;
            }


            data.pizzas.forEach((option, i) => {
                const b = document.createElement('button');
                b.textContent = option.pizza_name;
                b.setAttribute("pizza_id", option.pizza_id);
                b.classList.add('pizza-option-btn');

                b.onclick = () => {
                    Array.from(container.children).forEach(child => child.classList.remove('selected'));
                    b.classList.add('selected');
                    changeText(option);
                };

                container.appendChild(b);


                if (i === 0) {
                    b.classList.add('selected');
                    changeText(option);
                }
            });
        });

    orderBtn.onclick = null;
    orderBtn.onclick = function () {
        const pizzaId = orderBtn.getAttribute("pizza_id");
        if (!pizzaId) {
            alert("Please select a pizza option.");
            return;
        }
        const formData = new FormData();
        formData.append('pizza_id', pizzaId);

        fetch('/pizzacat/api/public/sync_cart.php', {
            method: 'POST',
            body: formData
        })
            .then(res => res.json())
            .then(data => {
                alert(data.message);
                document.getElementById('popup').style.display = 'none';
                updateQuantityOnServer();
            })
            .catch(err => {
                console.error("Upload failed:", err);
            });
    };
}


function changeText(pizza) {
    const preselectName = pizza.pizza_name;

    document.getElementById('popup').style.display = 'flex';
    document.getElementById('popup-title').textContent = preselectName;
    document.getElementById('pizza-info').textContent = pizza.pizza_info;
    document.querySelector('.pizza-image').src = `./public/Assets/pizzas/${pizza.pizza_image}`;

    const pizzaId = pizza.pizza_id;

    fetch(`/pizzacat/api/public/get_pizza_with_ingredients.php?pizza_id=${pizzaId}`)
        .then(res => res.json())
        .then(data => {
            if (!data.success || !data.pizza) {
                console.error('No pizza data found');
                return;
            }
            const ingredientList = document.querySelector('.ingredients-list');
            ingredientList.innerHTML = '';

            if (Array.isArray(data.pizza.ingredients) && data.pizza.ingredients.length > 0) {
                const ul = document.createElement('ul');
                data.pizza.ingredients.forEach(ing => {
                    const li = document.createElement('li');

                    const nameSpan = document.createElement('span');
                    nameSpan.textContent = ing.ingredient_name;
                    nameSpan.className = 'ingredient-name'; // optional for styling

                    const amountSpan = document.createElement('span');
                    amountSpan.textContent = `×${ing.amount}`;
                    amountSpan.className = 'ingredient-amount'; // optional for styling

                    li.appendChild(nameSpan);
                    li.appendChild(amountSpan);

                    ul.appendChild(li);

                });
                ingredientList.appendChild(ul);
            } else {
                ingredientList.textContent = 'No ingredients found.';
            }
            const orderBtn = document.querySelector('.order-btn');
            orderBtn.setAttribute("pizza_id", pizza.pizza_id);


        })
        .catch(err => console.error('Fout bij het toevoegen van de pizza:', err));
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


function togglePizzaDisplayByCategory() {
    const categorySelect = document.getElementById('pizzaCategory');
    const selectedCategory = categorySelect.value;
    const pizzasContainers = document.querySelectorAll('.pizza-grid-box');

    if (selectedCategory !== "all") {
        pizzasContainers.forEach(pizza => {
            const category = pizza.getAttribute('pizza_category');

            if (category === selectedCategory) {
                pizza.style.display = '';
            } else {
                pizza.style.display = 'none';
            }
        });
    } else {
        pizzasContainers.forEach(pizza => {
            pizza.style.display = 'block';
        });
    }
}

// Bind event listener
document.getElementById('pizzaCategory').addEventListener('change', togglePizzaDisplayByCategory);

// Initial call
togglePizzaDisplayByCategory();
