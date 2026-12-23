const products = [
  "Wireless Noise-Canceling Headphones",
  "Mechanical Gaming Keyboard",
  "Ergonomic Vertical Mouse",
  "27-Inch 4K IPS Monitor",
  "USB-C Multiport Hub",
  "Portable SSD 1TB",
  "Adjustable Laptop Stand",
  "1080p Streaming Webcam",
  "Studio Condenser Microphone",
  "Smart LED Desk Lamp"
];

const searchInput = document.getElementById("search");
const productList = document.getElementById("product-list");
const countDisplay = document.getElementById("count");

function renderList(items) {
  productList.innerHTML = "";
  countDisplay.textContent = `Showing ${items.length} of ${products.length} products`;

  if (items.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty";
    emptyItem.textContent = "No matching products found.";
    productList.appendChild(emptyItem);
    return;
  }

  items.forEach((product) => {
    const li = document.createElement("li");
    li.textContent = product;
    productList.appendChild(li);
  });
}

searchInput.addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  const filtered = products.filter((product) =>
    product.toLowerCase().includes(query)
  );
  renderList(filtered);
});

renderList(products);
