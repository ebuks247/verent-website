// Verent website. Listings below are sample data for the design; there is no backend yet.

const CITIES = {
  lagos: {
    name: "Lagos",
    per: "year",
    priceLabel: "Max rent per year",
    placeholder: "Area or estate, e.g. Yaba, Lekki Phase 1",
    prices: [["", "Any price"], [2000000, "₦2,000,000"], [5000000, "₦5,000,000"], [10000000, "₦10,000,000"], [20000000, "₦20,000,000"]],
    types: ["Self contain", "Mini flat", "Flat", "Terraced duplex", "Detached duplex", "Short-let"],
    fmt: (n) => "₦" + n.toLocaleString("en-NG"),
  },
  nairobi: {
    name: "Nairobi",
    per: "month",
    priceLabel: "Max rent per month",
    placeholder: "Area or estate, e.g. Kilimani, Westlands",
    prices: [["", "Any price"], [30000, "KSh 30,000"], [60000, "KSh 60,000"], [100000, "KSh 100,000"], [200000, "KSh 200,000"]],
    types: ["Bedsitter", "Studio", "Apartment", "Townhouse", "Short-let"],
    fmt: (n) => "KSh " + n.toLocaleString("en-KE"),
  },
};

const LISTINGS = [
  { city: "lagos", type: "Flat", title: "2 bedroom flat with prepaid meter", area: "Alagomeji, Yaba", price: 3500000, beds: 2, baths: 2, img: "yaba-flat", checked: "3 Dec", agent: "Tolu Adeyemi", rating: 4.8 },
  { city: "lagos", type: "Terraced duplex", title: "3 bedroom terraced duplex with BQ", area: "Lekki Phase 1", price: 12000000, beds: 3, baths: 4, img: "lekki-duplex", checked: "1 Dec", agent: "Chioma Eze", rating: 4.9 },
  { city: "lagos", type: "Mini flat", title: "Newly built mini flat, fitted kitchen", area: "Ogunlana Drive, Surulere", price: 1800000, beds: 1, baths: 1, img: "surulere-miniflat", checked: "28 Nov", agent: "Ibrahim Bello", rating: 4.6 },
  { city: "lagos", type: "Terraced duplex", title: "4 bedroom terrace in gated estate", area: "Ikate, Lekki", price: 15000000, beds: 4, baths: 5, img: "ikate-terrace", checked: "30 Nov", agent: "Funke Ogunleye", rating: 4.7 },
  { city: "lagos", type: "Short-let", title: "Serviced 2 bedroom, 24/7 power", area: "Ikeja GRA", price: 9000000, beds: 2, baths: 2, img: "ikeja-serviced", checked: "2 Dec", agent: "Kunle Martins", rating: 4.9 },
  { city: "lagos", type: "Detached duplex", title: "5 bedroom detached duplex with garden", area: "Magodo Phase 2", price: 18000000, beds: 5, baths: 6, img: "magodo-detached", checked: "27 Nov", agent: "Ada Nwosu", rating: 4.8 },
  { city: "nairobi", type: "Apartment", title: "2 bedroom apartment with balcony", area: "Kilimani", price: 75000, beds: 2, baths: 2, img: "kilimani-2bed", checked: "3 Dec", agent: "Wanjiru Kamau", rating: 4.8 },
  { city: "nairobi", type: "Apartment", title: "1 bedroom near Sarit Centre", area: "Westlands", price: 65000, beds: 1, baths: 1, img: "westlands-1bed", checked: "2 Dec", agent: "Brian Otieno", rating: 4.7 },
  { city: "nairobi", type: "Townhouse", title: "3 bedroom townhouse with DSQ", area: "Kileleshwa", price: 120000, beds: 3, baths: 3, img: "kileleshwa-3bed", checked: "29 Nov", agent: "Faith Njeri", rating: 4.9 },
  { city: "nairobi", type: "Studio", title: "Studio with borehole water and parking", area: "Ruaka", price: 22000, beds: 1, baths: 1, img: "ruaka-studio", checked: "1 Dec", agent: "Kevin Mwangi", rating: 4.5 },
  { city: "nairobi", type: "Bedsitter", title: "Bright bedsitter off Argwings Kodhek", area: "Kilimani", price: 35000, beds: 1, baths: 1, img: "kilimani-studio", checked: "30 Nov", agent: "Mercy Achieng", rating: 4.6 },
  { city: "nairobi", type: "Short-let", title: "Furnished 3 bedroom, weekly or monthly", area: "Lavington", price: 150000, beds: 3, baths: 3, img: "lavington-3bed", checked: "28 Nov", agent: "Daniel Kiprop", rating: 4.8 },
];

const state = { city: "lagos", type: "", q: "", beds: "", max: "" };
const saved = new Set();

const $ = (id) => document.getElementById(id);
const cardsEl = $("cards"), chipsEl = $("chips"), emptyEl = $("empty");

function icon(id, size = 16) {
  return `<svg width="${size}" height="${size}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
}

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
  const c = CITIES[state.city];
  const q = state.q.trim().toLowerCase();
  const list = LISTINGS.filter((l) =>
    l.city === state.city &&
    (!state.type || l.type === state.type) &&
    (!q || l.area.toLowerCase().includes(q) || l.title.toLowerCase().includes(q)) &&
    (!state.beds || l.beds >= +state.beds) &&
    (!state.max || l.price <= +state.max)
  );
  cardsEl.innerHTML = list.map((l, i) => `
    <article class="card">
      <div class="card-photo">
        <img src="assets/photos/${l.img}.jpg" alt="${l.title} in ${l.area}" loading="${i < 4 ? "eager" : "lazy"}" width="800" height="600">
        <span class="badge">${icon("check", 14)}Verified ${l.checked}</span>
        <button type="button" class="save" aria-label="Save ${l.title}" aria-pressed="${saved.has(l.img)}" data-id="${l.img}">${icon("heart", 24)}</button>
      </div>
      <div class="card-body">
        <p class="price">${c.fmt(l.price)} <small>/ ${c.per}</small></p>
        <p class="ptype">${l.type}</p>
        <h3 class="title">${l.title}</h3>
        <p class="loc">${icon("pin", 15)}${l.area}, ${c.name}</p>
        <p class="facts"><span>${icon("bed", 17)}${l.beds} ${l.beds === 1 ? "bed" : "beds"}</span><span>${icon("bath", 17)}${l.baths} ${l.baths === 1 ? "bath" : "baths"}</span></p>
        <p class="agent">${icon("star", 14)}<strong>${l.rating}</strong> ${l.agent}</p>
      </div>
      <a class="card-link" href="#" aria-label="View ${l.title}, ${l.area}"></a>
    </article>`).join("");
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

cardsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".save");
  if (!btn) return;
  e.preventDefault();
  const id = btn.dataset.id;
  saved.has(id) ? saved.delete(id) : saved.add(id);
  btn.setAttribute("aria-pressed", String(saved.has(id)));
});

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
