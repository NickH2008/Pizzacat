document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    updateCartCount();
    const cartBtn = document.getElementById('cart');
    if (cartBtn) {
        cartBtn.addEventListener('click', renderCart);
    }
});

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
    if (!container) return;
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
            cart[+btn.dataset.idx].qty++;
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
            cart.splice(+btn.dataset.idx, 1);
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
            updateCartCount();
        };
    });
}