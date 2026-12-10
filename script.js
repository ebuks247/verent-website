// Verent homepage. Data and card markup live in common.js.

const state = { city: "lagos", type: "", q: "", beds: "", max: "" };

const $ = (id) => document.getElementById(id);
const cardsEl = $("cards"), chipsEl = $("chips"), emptyEl = $("empty");

function setupCity() {
  const c = CITIES[state.city];
  $("city-name").textContent = c.name;
  $("price-label").textContent = c.priceLabel;
  $("q").placeholder = c.placeholder;
  $("type").innerHTML = `<option value="">Any type</option>` + c.types.map((t) => `<option>${t}</option>`).join("");
  $("max").innerHTML = c.prices.map(([v, l]) => `<option value="${v}">${l}</option>`).join("");
  document.querySelectorAll(".search-tab").forEach((t) => t.setAttribute("aria-selected", String(t.dataset.city === state.city)));
  chipsEl.innerHTML = ["All", ...c.types].map((t) => {
    const val = t === "All" ? "" : t;
    return `<button type="button" class="chip" data-type="${val}" aria-pressed="${state.type === val}">${t}</button>`;
  }).join("");
}

function render() {
  const q = state.q.trim().toLowerCase();
  const list = LISTINGS.filter((l) =>
    l.city === state.city &&
    (!state.type || l.type === state.type) &&
    (!q || l.area.toLowerCase().includes(q) || l.title.toLowerCase().includes(q)) &&
    (!state.beds || l.beds >= +state.beds) &&
    (!state.max || annualised(l) <= +state.max)
  );
  cardsEl.innerHTML = list.map(cardHTML).join("");
  syncSaved(cardsEl);
  emptyEl.hidden = list.length > 0;
  const filtered = state.type || q || state.beds || state.max;
  $("results-note").textContent = filtered
    ? `${list.length} verified ${list.length === 1 ? "home matches" : "homes match"} your search`
    : "Checked by our field team in the last 30 days";
}

function switchCity(city) {
  if (city === state.city) return;
  Object.assign(state, { city, type: "", q: "", beds: "", max: "" });
  $("search").reset();
  setupCity();
  render();
}

document.querySelectorAll(".search-tab").forEach((t) => t.addEventListener("click", () => switchCity(t.dataset.city)));

chipsEl.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  state.type = chip.dataset.type;
  $("type").value = state.type;
  chipsEl.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
  render();
});

$("search").addEventListener("submit", (e) => {
  e.preventDefault();
  Object.assign(state, { q: $("q").value, type: $("type").value, beds: $("beds").value, max: $("max").value });
  chipsEl.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.type === state.type)));
  render();
  $("listings").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});

wireSaveButtons(cardsEl);

document.querySelectorAll(".area").forEach((a) => a.addEventListener("click", () => {
  switchCity(a.dataset.city);
  state.q = a.dataset.area;
  $("q").value = state.q;
  render();
}));

document.querySelector('[data-jump="shortlet"]').addEventListener("click", () => {
  state.type = "Short-let";
  $("type").value = state.type;
  chipsEl.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.type === state.type)));
  render();
});

setupCity();
render();
