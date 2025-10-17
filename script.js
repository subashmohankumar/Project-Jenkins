// Define form data structure
const formFields = [
  { id: "fullName", type: "text", required: true },
  { id: "email", type: "email", required: true },
  { id: "phone", type: "tel", required: true },
  { id: "branch", type: "select", required: true },
  { id: "year", type: "select", required: true },
  { id: "workshop", type: "select", required: true }
];

// Form submission handler
document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = new FormData(this);
  const registrationData = {};
  for (let [key, value] of formData.entries()) {
    registrationData[key] = value;
  }

  setTimeout(() => {
    showSuccessModal();
    this.reset();
  }, 1000);
});

// Success modal functions
function showSuccessModal() {
  const modal = document.getElementById("successModal");
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeSuccessModal() {
  const modal = document.getElementById("successModal");
  modal.classList.add("hidden");
  document.body.style.overflow = "auto";
}

// Input animation
document.querySelectorAll("input, select").forEach((el) => {
  el.addEventListener("focus", () => el.parentElement.classList.add("animate-pulse"));
  el.addEventListener("blur", () => el.parentElement.classList.remove("animate-pulse"));
});
