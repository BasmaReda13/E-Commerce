function isUserLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

function loadCart() {
    if (!isUserLoggedIn()) {
        alert('Please login to add items to cart!');
        window.location.href = 'login.html';
        return;
    }
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItemsDiv = document.getElementById('cartItems');
    const summarySection = document.getElementById('summarySection');

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>
                <p>Add some items to proceed with checkout</p>
                <a href="home.html" class="continue-shopping">← Continue Shopping</a>
            </div>
        `;
        summarySection.style.display = 'none';
        return;
    }

    let subtotal = 0;
    let html = '';

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        // Fixed: Use item.title instead of item.name
        const itemName = item.title || item.name || 'Product';
        const itemImage = item.image || 'https://via.placeholder.com/80';

        html += `
            <div class="cart-item">
                <img src="${itemImage}" alt="${itemName}" class="item-image">
                <div class="item-details">
                    <div class="item-name">${itemName}</div>
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="decreaseQuantity(${index})">-</button>
                        <span class="qty-display">${item.quantity}</span>
                        <button class="qty-btn" onclick="increaseQuantity(${index})">+</button>
                        <button class="remove-btn" onclick="removeItem(${index})">🗑 Remove</button>
                    </div>
                </div>
                <div class="item-price">$${itemTotal.toFixed(2)}</div>
            </div>
        `;
    });

    cartItemsDiv.innerHTML = html;

    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
    document.getElementById('modalTotal').textContent = `$${total.toFixed(2)}`;

    summarySection.style.display = 'block';
}

function increaseQuantity(index) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart[index].quantity++;
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
}

function decreaseQuantity(index) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
    } else {
        removeItem(index);
    }
}

function removeItem(index) {
    if (confirm('Are you sure you want to remove this item?')) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
    }
}

function completeCheckout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = document.getElementById('total').textContent;

    // Show modal
    const modal = document.getElementById('successModal');
    modal.classList.add('show');

    // Clear cart
    localStorage.removeItem('cart');
}

function closeModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('show');
    loadCart();
}

function closeModalOnOverlay(event) {
    if (event.target.id === 'successModal') {
        closeModal();
    }
}

function returnToHome() {
    window.location.href = 'home.html';
}

// Close modal when clicking X button
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn = document.querySelector('.btn-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
});

// Load cart on page load
window.onload = loadCart;