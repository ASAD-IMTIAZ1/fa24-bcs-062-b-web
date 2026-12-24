const sizeButtons = document.querySelectorAll('.size');
const addToBagButton = document.getElementById('add-to-bag');
const sizeError = document.getElementById('size-error');
const productError = document.getElementById('product-error');
const productSection = document.querySelector('.product');
let selectedProduct = null;

if (productSection) {
    selectedProduct = {
        id: productSection.dataset.productId,
        name: productSection.dataset.productName,
        price: Number(productSection.dataset.productPrice),
        image: productSection.dataset.productImage
    };
}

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

