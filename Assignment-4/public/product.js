const sizeButtons = document.querySelectorAll('.size');
const addToBagButton = document.getElementById('add-to-bag');
const sizeError = document.getElementById('size-error');
const productError = document.getElementById('product-error');
let selectedProduct = null;

sizeButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        sizeButtons.forEach(function (item) { item.classList.remove('selected'); });
        button.classList.add('selected');
        sizeError.hidden = true;
    });
});

addToBagButton.addEventListener('click', function () {
    const selectedSize = document.querySelector('.size.selected');
    if (!selectedSize) {
        sizeError.hidden = false;
        return;
    }

    if (!selectedProduct) {
        productError.textContent = 'This product could not be loaded.';
        return;
    }

    CartStore.add(selectedProduct);

    addToBagButton.textContent = 'Added to Bag';
    addToBagButton.disabled = true;
    window.setTimeout(function () {
        addToBagButton.textContent = 'Add to Bag';
        addToBagButton.disabled = false;
    }, 900);
});

async function loadSelectedProduct() {
    const productId = new URLSearchParams(window.location.search).get('id');

    if (!productId) {
        productError.textContent = 'Select a product from the catalogue first.';
        addToBagButton.disabled = true;
        return;
    }

    try {
        const response = await fetch(`/api/products/${encodeURIComponent(productId)}`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Product not found.');
        }

        selectedProduct = {
            id: String(data.product.id),
            name: data.product.name,
            price: data.product.price,
            image: data.product.image
        };

        document.getElementById('product-name').textContent = data.product.name;
        document.getElementById('product-category').textContent = data.product.categoryLabel;
        document.getElementById('product-price').textContent = `$${data.product.price}`;
        document.getElementById('product-description').textContent = data.product.description;
        document.getElementById('main-image').src = data.product.image;
        document.getElementById('main-image').alt = data.product.name;
    } catch (error) {
        productError.textContent = error.message;
        addToBagButton.disabled = true;
    }
}

loadSelectedProduct();
