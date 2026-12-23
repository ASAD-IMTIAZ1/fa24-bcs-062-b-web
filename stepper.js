const MIN_QUANTITY = 1;
let quantity = MIN_QUANTITY;

const decrementBtn = document.getElementById("decrement");
const incrementBtn = document.getElementById("increment");
const quantityDisplay = document.getElementById("quantity");

function updateUI() {
  quantityDisplay.textContent = quantity;
  decrementBtn.disabled = quantity <= MIN_QUANTITY;
}

decrementBtn.addEventListener("click", () => {
  if (quantity > MIN_QUANTITY) {
    quantity--;
    updateUI();
  }
});

incrementBtn.addEventListener("click", () => {
  quantity++;
  updateUI();
});

updateUI();
