// Verent website: small interactions only. There is no backend yet.

const budgets = {
  lagos: {
    label: "Budget per year",
    placeholder: "Yaba, Lekki, Ikeja…",
    options: ["Up to ₦1.5M", "₦1.5M – ₦3M", "₦3M – ₦6M", "Over ₦6M"],
  },
  nairobi: {
    label: "Budget per month",
    placeholder: "Kilimani, Westlands, Ruaka…",
    options: ["Up to KSh 25,000", "KSh 25,000 – 50,000", "KSh 50,000 – 100,000", "Over KSh 100,000"],
  },
};

const search = document.getElementById("search");
const budget = document.getElementById("budget");
const budgetLabel = document.getElementById("budget-label");
const area = document.getElementById("area");
const searchNote = document.getElementById("search-note");

search.querySelectorAll('input[name="city"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    const city = budgets[radio.value];
    budgetLabel.textContent = city.label;
    area.placeholder = city.placeholder;
    budget.innerHTML = city.options.map((o, i) => `<option${i === 2 ? " selected" : ""}>${o}</option>`).join("");
    searchNote.textContent = "";
  });
});

search.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = search.querySelector('input[name="city"]:checked').value === "lagos" ? "Lagos" : "Nairobi";
  searchNote.textContent = `Verified listings in ${city} open at launch. Join the list below to hear first.`;
});

// Early access form: validates in the browser, sends nothing until a backend is connected.
const join = document.getElementById("join");
const status = document.getElementById("join-status");

join.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = join.elements.name.value.trim();
  const phone = join.elements.phone.value.trim();
  status.classList.remove("is-error");
  if (!name || phone.replace(/\D/g, "").length < 7) {
    status.classList.add("is-error");
    status.textContent = !name ? "Enter your full name." : "Enter a phone or WhatsApp number with at least 7 digits.";
    (!name ? join.elements.name : join.elements.phone).focus();
    return;
  }
  status.textContent = `Thanks, ${name.split(" ")[0]}. You're on the early access list for ${join.elements.city.value}.`;
  join.reset();
});
