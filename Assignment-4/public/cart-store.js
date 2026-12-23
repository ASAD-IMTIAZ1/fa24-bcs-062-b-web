const CartStore = (function () {
    let cart = [];

    try {
        cart = JSON.parse(localStorage.getItem('nikeCart')) || [];
    } catch (error) {
        cart = [];
    }

    function save() {
        localStorage.setItem('nikeCart', JSON.stringify(cart));
        updateHeaderCount();
    }

    function updateHeaderCount() {
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        document.querySelectorAll('#cart-count').forEach(function (element) {
            element.textContent = count;
        });
    }

    function add(product) {
        const id = String(product.id);
        const existing = cart.find(function (item) { return String(item.id) === id; });
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({
                id: id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
        save();
    }

    function setQuantity(id, quantity) {
        cart = cart.map(function (item) {
            if (String(item.id) === String(id)) {
                const safeQuantity = Math.min(99, Math.max(1, Math.floor(quantity)));
                return Object.assign({}, item, { quantity: safeQuantity });
            }
            return item;
        });
        save();
    }

    function remove(id) {
        cart = cart.filter(function (item) { return String(item.id) !== String(id); });
        save();
    }

    function getItems() {
        return cart.map(function (item) { return Object.assign({}, item); });
    }

    function clear() {
        cart = [];
        save();
    }

    function getTotal() {
        return cart.reduce(function (total, item) {
            return total + item.price * item.quantity;
        }, 0);
    }

    updateHeaderCount();

    return { add, setQuantity, remove, getItems, clear, getTotal, updateHeaderCount };
})();
