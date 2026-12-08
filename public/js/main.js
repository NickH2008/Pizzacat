document.addEventListener('DOMContentLoaded', function () {
    fetch('/pizzacat/api/public/discont.php')
        .then(response => response.json())
        .then(data => {
            const container = document.getElementById('discounted-pizzas');
            if (!container) return;
            if (data.success && Array.isArray(data.pizzas) && data.pizzas.length > 0) {
                data.pizzas.forEach(order => {
                    const pizzaElement = createPizzaElement(order);
                    container.appendChild(pizzaElement);
                });
            } else {
                container.innerHTML = '<p>No discounted pizzas found.<a href="/pizzacat/pizzas">check more pizzas</a></p>';
            }
        })
        .catch(error => {
            console.error('Error fetching discounted pizzas:', error);
            const container = document.getElementById('discounted-pizzas');
            if (container) container.innerHTML = '<p>Error loading discounted pizzas.</p>';
        });
});

function createPizzaElement(pizza) {
    const box = document.createElement('div');
    box.className = 'pizza-grid-box';

    const span = document.createElement('span');
    span.className = 'pizza-grid-span';
    span.textContent = pizza.discont_name;
    box.appendChild(span);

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
