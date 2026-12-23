const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const emailInput = document.getElementById("email");
const feedback = document.getElementById("feedback");

emailInput.addEventListener("input", () => {
  const value = emailInput.value.trim();

  if (value === "") {
    emailInput.className = "";
    feedback.className = "";
    feedback.textContent = "";
    return;
  }

  if (emailRegex.test(value)) {
    emailInput.className = "valid";
    feedback.className = "valid";
    feedback.textContent = "✓ Valid email address";
  } else {
    emailInput.className = "invalid";
    feedback.className = "invalid";
    feedback.textContent = "✕ Please enter a valid email address";
  }
});
