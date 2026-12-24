let products = [];

const productGrid = document.getElementById('product-grid');
const sortSelect = document.getElementById('sort-products');
const productCount = document.querySelector('.product-count');


async function loadProducts() {
    try {
        const response = await fetch('/api/products');

        if (!response.ok) {
            throw new Error('Could not load products');
        }

        const data = await response.json();

        products = data.products.map(function (product) {
            return {
                ...product,
                id: String(product.id)
            };
        });

        renderProducts(products);

    } catch (error) {
        console.error(error);

        productGrid.innerHTML =
            '<p class="load-error">Unable to load products. Please refresh the page.</p>';
    }
}


function renderProducts(items) {
    productGrid.innerHTML = items.map(function (product) {
        const tag = product.tag ? `<span class="tag">${product.tag}</span>` : '';
        return `
            <article class="product-card">
                <div class="product-image">
                    <a class="product-detail-link" href="product.html?id=${encodeURIComponent(product.id)}">
                        <img src="${product.image}" alt="${product.name}">
                    </a>
                    ${tag}
                </div>
                <div class="product-info">
                    <p class="product-category">${product.categoryLabel}</p>
                    <h3><a class="product-detail-link" href="product.html?id=${encodeURIComponent(product.id)}">${product.name}</a></h3>
                    <p class="product-description">${product.description}</p>
                    <p class="product-price">$${product.price}</p>
                    <button type="button" class="add-to-cart" data-product-id="${product.id}">Add to Cart</button>
                </div>
            </article>`;
    }).join('');

    productCount.textContent = `${items.length} Products`;
}

function applyFilters() {
    const categoryValues = Array.from(document.querySelectorAll('.filter-group input:checked'))
        .filter(function (input) { return input.closest('.filter-group')?.querySelector('h3')?.textContent.includes('Category'); })
        .map(function (input) { return input.parentElement.textContent.trim(); });

    let filtered = products.filter(function (product) {
        return categoryValues.length === 0 || categoryValues.includes(product.category);
    });

    const sortMode = sortSelect.value;
    if (sortMode === 'price-low') filtered = filtered.slice().sort((a, b) => a.price - b.price);
    if (sortMode === 'price-high') filtered = filtered.slice().sort((a, b) => b.price - a.price);
    if (sortMode === 'name') filtered = filtered.slice().sort((a, b) => a.name.localeCompare(b.name));

    renderProducts(filtered);
}

productGrid.addEventListener('click', function (event) {
    const button = event.target.closest('.add-to-cart');
    if (!button) return;

    const id = String(button.dataset.productId);
    const product = products.find(function (item) { return String(item.id) === id; });
    if (!product) return;

    CartStore.add(product);
    button.textContent = 'Added';
    button.disabled = true;
    window.setTimeout(function () {
        button.textContent = 'Add to Cart';
        button.disabled = false;
    }, 900);
});

sortSelect.addEventListener('change', applyFilters);
document.querySelectorAll('.filter-group input[type="checkbox"]').forEach(function (input) {
    input.addEventListener('change', applyFilters);
});

document.getElementById('toggle-filters').addEventListener('click', function () {
    const catalogue = document.querySelector('.catalogue-section');
    const hidden = catalogue.classList.toggle('filters-hidden');
    this.textContent = (hidden ? 'Show Filters' : 'Hide Filters') + ' ☰';
});

loadProducts();
