const sizeButtons = document.querySelectorAll('.size');
const addToBagButton = document.getElementById('add-to-bag');
const sizeError = document.getElementById('size-error');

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

    CartStore.add({
        id: 'apex-striker-elite',
        name: 'Apex Striker Elite',
        price: 270,
        image: 'images/cleatview1.jpg'
    });

    addToBagButton.textContent = 'Added to Bag';
    addToBagButton.disabled = true;
    window.setTimeout(function () {
        addToBagButton.textContent = 'Add to Bag';
        addToBagButton.disabled = false;
    }, 900);
});
