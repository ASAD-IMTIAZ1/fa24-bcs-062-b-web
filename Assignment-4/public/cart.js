const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutForm = document.getElementById('checkout-form');

function renderCart() {
    const items = CartStore.getItems();

    if (items.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart"><h2>Your cart is empty</h2><a href="catalogue.html">Continue Shopping</a></div>';
        cartTotal.textContent = '$0.00';
        return;
    }

    cartItems.innerHTML = items.map(function (item) {
        return `
            <article class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p>$${item.price.toFixed(2)}</p>
                    <label>Quantity
                        <input type="number" class="quantity-input" data-id="${item.id}" min="1" max="99" value="${item.quantity}">
                    </label>
                </div>
                <strong class="line-total">$${(item.price * item.quantity).toFixed(2)}</strong>
                <button type="button" class="remove-item" data-id="${item.id}">Remove</button>
            </article>`;
    }).join('');

    cartTotal.textContent = `$${CartStore.getTotal().toFixed(2)}`;
}

cartItems.addEventListener('input', function (event) {
    if (!event.target.classList.contains('quantity-input')) return;
    const quantity = parseInt(event.target.value, 10);
    if (Number.isNaN(quantity) || quantity < 1) return;
    CartStore.setQuantity(event.target.dataset.id, quantity);
    renderCart();
});

cartItems.addEventListener('change', function (event) {
    if (!event.target.classList.contains('quantity-input')) return;
    const quantity = parseInt(event.target.value, 10);
    if (Number.isNaN(quantity) || quantity < 1) return;
    CartStore.setQuantity(event.target.dataset.id, quantity);
    renderCart();
});

cartItems.addEventListener('click', function (event) {
    const button = event.target.closest('.remove-item');
    if (!button) return;
    CartStore.remove(button.dataset.id);
    renderCart();
});

checkoutForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const name = document.getElementById('customer-name').value.trim();
    const email = document.getElementById('customer-email').value.trim();
    const phone = document.getElementById('customer-phone').value.trim();
    const address = document.getElementById('customer-address').value.trim();

    const nameRegex = /^[A-Za-z][A-Za-z .'’-]{1,49}$/;
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    const phoneRegex = /^\+?[0-9][0-9 ()-]{7,14}[0-9]$/;

    let valid = true;

    document.querySelectorAll('.field-error').forEach(function (element) { element.textContent = ''; });

    if (!nameRegex.test(name)) {
        document.getElementById('name-error').textContent = 'Enter a valid name (at least 2 letters).';
        valid = false;
    }
    if (!emailRegex.test(email)) {
        document.getElementById('email-error').textContent = 'Enter a valid email, such as name@example.com.';
        valid = false;
    }
    if (!phoneRegex.test(phone)) {
        document.getElementById('phone-error').textContent = 'Enter a valid phone number (8–15 digits).';
        valid = false;
    }
    if (address.length < 8) {
        document.getElementById('address-error').textContent = 'Enter a complete delivery address.';
        valid = false;
    }

    if (CartStore.getItems().length === 0) {
        const message = document.getElementById('checkout-success');
        message.textContent = 'Your cart is empty. Add an item before checkout.';
        message.classList.add('error');
        valid = false;
    } else {
        const message = document.getElementById('checkout-success');
        message.textContent = '';
        message.classList.remove('error');
    }

    if (!valid) return;

    if (!Auth.getToken()) {
        Auth.redirectToLogin();
        return;
    }

    const submitButton = checkoutForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    const checkoutMessage = document.getElementById('checkout-success');
    checkoutMessage.textContent = 'Submitting order...';
    checkoutMessage.classList.remove('error');

    const items = CartStore.getItems().map(function (item) {
        return {
            productId: String(item.id),
            quantity: Number(item.quantity)
        };
    });

    try {
        const response = await Auth.authenticatedFetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                items: items,
                shippingInfo: {
                    name: name,
                    email: email,
                    phone: phone,
                    address: address
                }
            })
        });
        const data = await response.json();

        if (response.status === 401) {
            Auth.redirectToLogin();
            return;
        }

        if (!response.ok) {
            checkoutMessage.textContent = data.message || 'Unable to place the order.';
            checkoutMessage.classList.add('error');
            return;
        }

        CartStore.clear();
        checkoutForm.reset();
        renderCart();
        checkoutMessage.textContent = `Order placed successfully! Order #${data.order._id}`;
        checkoutMessage.classList.remove('error');
    } catch (error) {
        checkoutMessage.textContent =
            'Unable to connect to the server. Your cart has been preserved.';
        checkoutMessage.classList.add('error');
    } finally {
        submitButton.disabled = false;
    }
});

renderCart();
