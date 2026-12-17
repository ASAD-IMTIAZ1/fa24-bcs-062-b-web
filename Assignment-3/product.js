const sizeButtons = document.querySelectorAll('.size');
const addToBagButton = document.getElementById('add-to-bag');
const sizeError = document.getElementById('size-error');
let selectedProduct = null;

sizeButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        sizeButtons.forEach(function (item) { item.classList.remove('selected'); });
        button.classList.add('selected');
        sizeError.hidden = true;
    });
});

async function loadSelectedProduct() {
    const requestedId = Number(new URLSearchParams(window.location.search).get('id')) || 1;
    addToBagButton.disabled = true;

    try {
        const response = await fetch('products.json');
        if (!response.ok) throw new Error('Could not load product');

        const products = await response.json();
        selectedProduct = products.find(function (product) {
            return product.id === requestedId;
        });

        if (!selectedProduct) throw new Error('Product not found');

        document.getElementById('product-name').textContent = selectedProduct.name;
        document.getElementById('product-category').textContent = selectedProduct.categoryLabel;
        document.getElementById('product-price').textContent = `$${selectedProduct.price}`;
        document.getElementById('product-description').textContent = selectedProduct.description;

        const mainImage = document.getElementById('main-image');
        mainImage.src = selectedProduct.image;
        mainImage.alt = selectedProduct.name;
        document.querySelectorAll('.thumb').forEach(function (thumb) {
            thumb.src = selectedProduct.image;
            thumb.alt = selectedProduct.name;
        });

        document.title = `${selectedProduct.name} | Nike Store`;
        addToBagButton.disabled = false;
    } catch (error) {
        document.getElementById('product-name').textContent = 'Product unavailable';
        document.getElementById('product-description').textContent = 'This product could not be loaded.';
    }
}

addToBagButton.addEventListener('click', function () {
    const selectedSize = document.querySelector('.size.selected');
    if (!selectedSize) {
        sizeError.hidden = false;
        return;
    }

    if (!selectedProduct) return;

    CartStore.add(selectedProduct);
    addToBagButton.textContent = 'Added to Bag';
    addToBagButton.disabled = true;
    window.setTimeout(function () {
        addToBagButton.textContent = 'Add to Bag';
        addToBagButton.disabled = false;
    }, 900);
});

loadSelectedProduct();
