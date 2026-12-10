// Verent: shared data and helpers for the homepage and listing pages.
// All listings, agents, reviews and prices below are SAMPLE DATA for the design. There is no backend yet.

const CITIES = {
  lagos: {
    name: "Lagos",
    per: "year",
    priceLabel: "Max rent per year",
    placeholder: "Area or estate, e.g. Yaba, Lekki Phase 1",
    prices: [["", "Any price"], [2000000, "₦2,000,000"], [5000000, "₦5,000,000"], [10000000, "₦10,000,000"], [20000000, "₦20,000,000"]],
    types: ["Self contain", "Mini flat", "Flat", "Terraced duplex", "Detached duplex", "Short-let"],
    fmt: (n) => "₦" + Math.round(n).toLocaleString("en-NG"),
  },
  nairobi: {
    name: "Nairobi",
    per: "month",
    priceLabel: "Max rent per month",
    placeholder: "Area or estate, e.g. Kilimani, Westlands",
    prices: [["", "Any price"], [30000, "KSh 30,000"], [60000, "KSh 60,000"], [100000, "KSh 100,000"], [200000, "KSh 200,000"]],
    types: ["Bedsitter", "Studio", "Apartment", "Townhouse", "Short-let"],
    fmt: (n) => "KSh " + Math.round(n).toLocaleString("en-KE"),
  },
};

const R = "rooms/";

const LISTINGS = [
  {
    id: "yaba-flat", city: "lagos", type: "Flat", title: "2 bedroom flat with prepaid meter", area: "Alagomeji, Yaba",
    street: "Off Herbert Macaulay Way", lat: 6.5040, lon: 3.3775, price: 3500000, beds: 2, baths: 2, toilets: 3, size: 95,
    floor: "2nd of 4", furnished: "Unfurnished", available: "1 Jan 2027", built: 2019, parking: "1 space", serviceCharge: 250000,
    checked: "3 Dec", officer: "Emeka O.", pano: "tiled-flat",
    agent: { name: "Tolu Adeyemi", rating: 4.8, reviews: 37, deals: 52, since: 2021, responds: "within an hour" },
    photos: ["yaba-flat.jpg", R + "living-a.jpg", R + "kitchen-a.jpg", R + "bed-a.jpg", R + "bath-a.jpg", R + "dining-b.jpg", R + "bed-b.jpg"],
    about: "A bright two-bedroom flat in a quiet compound of eight units, a short walk from Herbert Macaulay Way. Both bedrooms are en-suite with built-in wardrobes, and there is a guest toilet off the living room. The kitchen has a gas cooker point, plenty of cabinets and a small store. The building has a prepaid meter for each flat, a borehole with treated water, and a shared generator for the common areas.",
    amenities: ["Prepaid electricity meter", "Borehole water with treatment", "Both bedrooms en-suite", "Guest toilet", "Built-in wardrobes", "POP ceilings", "Fitted kitchen with store", "Gated compound", "Security man on duty", "1 parking space"],
    nearby: [["Yaba train station (Red Line)", "1.1 km"], ["University of Lagos", "2.6 km"], ["Tejuosho Market", "1.6 km"], ["Third Mainland Bridge access", "3.2 km"]],
  },
  {
    id: "lekki-duplex", city: "lagos", type: "Terraced duplex", title: "3 bedroom terraced duplex with BQ", area: "Lekki Phase 1",
    street: "Off Admiralty Way", lat: 6.4474, lon: 3.4723, price: 12000000, beds: 3, baths: 4, toilets: 4, size: 210,
    floor: "Ground and 1st", furnished: "Unfurnished", available: "15 Jan 2027", built: 2021, parking: "2 spaces", serviceCharge: 1200000,
    checked: "1 Dec", officer: "Bisi A.", pano: "living-empty",
    agent: { name: "Chioma Eze", rating: 4.9, reviews: 61, deals: 88, since: 2020, responds: "within an hour" },
    photos: ["lekki-duplex.jpg", R + "living-b.jpg", R + "kitchen-b.jpg", R + "dining-a.jpg", R + "bed-a.jpg", R + "bath-c.jpg", R + "bed-b.jpg", R + "bath-b.jpg"],
    about: "A modern terraced duplex in a small estate of six units off Admiralty Way. Downstairs has a guest toilet, a living and dining area that opens to a small garden, and a kitchen with a pantry and laundry space. Upstairs are three en-suite bedrooms, including a main bedroom with a walk-in closet. There is a one-room boys' quarters (BQ) with its own bathroom. Power is backed by an estate generator and each unit has an inverter.",
    amenities: ["One-room BQ with bathroom", "All bedrooms en-suite", "Walk-in closet", "Estate generator and inverter", "Prepaid meter", "Treated borehole water", "Pantry and laundry space", "Private garden", "24/7 estate security", "2 parking spaces"],
    nearby: [["Admiralty Way shops and restaurants", "0.8 km"], ["Lekki–Ikoyi Link Bridge", "2.1 km"], ["Elegushi Beach", "3.4 km"], ["Lekki Conservation Centre", "4.5 km"]],
  },
  {
    id: "surulere-miniflat", city: "lagos", type: "Mini flat", title: "Newly built mini flat, fitted kitchen", area: "Ogunlana Drive, Surulere",
    street: "Off Ogunlana Drive", lat: 6.4975, lon: 3.3530, price: 1800000, beds: 1, baths: 1, toilets: 1, size: 48,
    floor: "1st of 3", furnished: "Unfurnished", available: "Now", built: 2025, parking: "Street parking", serviceCharge: 120000,
    checked: "28 Nov", officer: "Emeka O.", pano: "tiled-flat",
    agent: { name: "Ibrahim Bello", rating: 4.6, reviews: 19, deals: 24, since: 2023, responds: "within 3 hours" },
    photos: ["surulere-miniflat.jpg", R + "empty-a.jpg", R + "kitchen-c.jpg", R + "bed-a.jpg", R + "bath-b.jpg"],
    about: "A newly built mini flat (one bedroom and a living room) in a three-storey block close to Ogunlana Drive. First occupants: the tiles, fittings and kitchen units are new. The bedroom has a wardrobe, the bathroom has a shower, and the kitchen is fitted with cabinets and a sink. Water comes from a borehole and each flat has its own prepaid meter.",
    amenities: ["New building, first tenants", "Fitted kitchen", "Prepaid electricity meter", "Borehole water", "Wardrobe in bedroom", "Tiled floors", "Gated compound"],
    nearby: [["Adeniran Ogunsanya Shopping Mall", "1.0 km"], ["Teslim Balogun Stadium", "1.7 km"], ["Ojuelegba bus stop", "2.2 km"], ["Lagos University Teaching Hospital", "3.0 km"]],
  },
  {
    id: "ikate-terrace", city: "lagos", type: "Terraced duplex", title: "4 bedroom terrace in gated estate", area: "Ikate, Lekki",
    street: "Ikate Elegushi", lat: 6.4400, lon: 3.4980, price: 15000000, beds: 4, baths: 5, toilets: 5, size: 260,
    floor: "Ground, 1st and 2nd", furnished: "Unfurnished", available: "1 Feb 2027", built: 2022, parking: "2 spaces", serviceCharge: 1500000,
    checked: "30 Nov", officer: "Bisi A.", pano: "living-empty",
    agent: { name: "Funke Ogunleye", rating: 4.7, reviews: 42, deals: 60, since: 2020, responds: "within 2 hours" },
    photos: ["ikate-terrace.jpg", R + "living-d.jpg", R + "kitchen-a.jpg", R + "dining-a.jpg", R + "bed-a.jpg", R + "bath-a.jpg", R + "bed-b.jpg", R + "bath-c.jpg"],
    about: "A four-bedroom terrace on three floors inside a gated estate with paved roads and street lights. The ground floor has a family lounge, kitchen and guest toilet; the first floor has a family room and two bedrooms; the top floor is the main suite with a private balcony. The estate has central water treatment, a generator for common areas and a security gate with visitor log.",
    amenities: ["Gated estate with visitor log", "Paved roads and street lights", "All bedrooms en-suite", "Family lounge", "Private balcony", "BQ", "Central water treatment", "Inverter backup", "2 parking spaces"],
    nearby: [["Elegushi Beach", "1.5 km"], ["Circle Mall, Jakande", "2.8 km"], ["Lekki Phase 1", "3.0 km"], ["Lekki Toll Gate", "2.4 km"]],
  },
  {
    id: "ikeja-serviced", city: "lagos", type: "Short-let", per: "month", title: "Serviced 2 bedroom, 24/7 power", area: "Ikeja GRA",
    street: "Off Isaac John Street", lat: 6.5800, lon: 3.3550, price: 1200000, beds: 2, baths: 2, toilets: 3, size: 110,
    floor: "3rd of 5", furnished: "Fully furnished", available: "Now", built: 2020, parking: "1 space", serviceCharge: 0,
    checked: "2 Dec", officer: "Sade K.", pano: "furnished-suite", minStay: "1 month",
    agent: { name: "Kunle Martins", rating: 4.9, reviews: 74, deals: 120, since: 2019, responds: "within an hour" },
    photos: ["ikeja-serviced.jpg", R + "living-e.jpg", R + "kitchen-b.jpg", R + "bed-a.jpg", R + "bath-c.jpg", R + "dining-b.jpg"],
    about: "A fully furnished and serviced two-bedroom apartment in Ikeja GRA, let by the month. Rent includes 24/7 power, fibre internet, DSTV, weekly cleaning and security. It suits people relocating, on a project, or waiting for a long-term home. The building has a lift and a small gym.",
    amenities: ["24/7 power included", "Fibre internet included", "Weekly cleaning", "Fully furnished", "Air conditioning in all rooms", "Lift", "Gym", "Washing machine", "Smart TV with DSTV", "1 parking space"],
    nearby: [["Ikeja City Mall", "2.0 km"], ["Murtala Muhammed Airport", "5.2 km"], ["Allen Avenue", "2.6 km"], ["Lagos State Secretariat, Alausa", "3.1 km"]],
  },
  {
    id: "magodo-detached", city: "lagos", type: "Detached duplex", title: "5 bedroom detached duplex with garden", area: "Magodo Phase 2",
    street: "Magodo GRA Phase 2", lat: 6.6230, lon: 3.3830, price: 18000000, beds: 5, baths: 6, toilets: 6, size: 400,
    floor: "Ground and 1st", furnished: "Unfurnished", available: "1 Jan 2027", built: 2016, parking: "4 spaces", serviceCharge: 900000,
    checked: "27 Nov", officer: "Sade K.", pano: "living-empty",
    agent: { name: "Ada Nwosu", rating: 4.8, reviews: 33, deals: 45, since: 2021, responds: "within 2 hours" },
    photos: ["magodo-detached.jpg", R + "living-c.jpg", R + "dining-a.jpg", R + "kitchen-a.jpg", R + "bed-a.jpg", R + "bath-a.jpg", R + "bed-b.jpg", R + "bath-b.jpg"],
    about: "A detached five-bedroom duplex on a large plot in Magodo GRA Phase 2, with a front lawn, a paved compound for four cars and a two-room boys' quarters. Inside are a guest bedroom downstairs, two living rooms, a dining area and a large kitchen with a store. The estate is gated with its own security patrol.",
    amenities: ["Detached on its own plot", "Front lawn and garden", "Two-room BQ", "Guest bedroom downstairs", "Two living rooms", "Kitchen with store", "Gated estate with patrol", "Treated borehole water", "4 parking spaces"],
    nearby: [["Lagos–Ibadan Expressway", "1.6 km"], ["Magodo shopping arcade", "1.1 km"], ["Ojota bus terminal", "5.0 km"], ["Ketu market", "4.2 km"]],
  },
  {
    id: "kilimani-2bed", city: "nairobi", type: "Apartment", title: "2 bedroom apartment with balcony", area: "Kilimani",
    street: "Off Ngong Road", lat: -1.2900, lon: 36.7830, price: 75000, beds: 2, baths: 2, toilets: 2, size: 90,
    floor: "5th of 9", furnished: "Unfurnished", available: "1 Jan 2027", built: 2020, parking: "1 space", serviceCharge: 0,
    checked: "3 Dec", officer: "Joyce W.", pano: "living-empty",
    agent: { name: "Wanjiru Kamau", rating: 4.8, reviews: 48, deals: 70, since: 2020, responds: "within an hour" },
    photos: ["kilimani-2bed.jpg", R + "living-a.jpg", R + "kitchen-c.jpg", R + "bed-a.jpg", R + "bath-a.jpg", R + "dining-b.jpg"],
    about: "A two-bedroom apartment on the fifth floor with a balcony facing the trees along Ngong Road. The main bedroom is en-suite, the kitchen is open-plan with fitted cabinets, and there is a separate laundry area. The building has two lifts, a backup generator, borehole water and a rooftop terrace.",
    amenities: ["Balcony", "Main bedroom en-suite", "Open-plan fitted kitchen", "Two lifts", "Backup generator", "Borehole water", "Rooftop terrace", "CCTV and 24/7 guards", "1 parking space"],
    nearby: [["Yaya Centre", "0.8 km"], ["The Nairobi Hospital", "2.1 km"], ["Nairobi CBD", "4.0 km"], ["Kenyatta Avenue bus stage", "3.8 km"]],
  },
  {
    id: "westlands-1bed", city: "nairobi", type: "Apartment", title: "1 bedroom near Sarit Centre", area: "Westlands",
    street: "Off Lower Kabete Road", lat: -1.2640, lon: 36.8030, price: 65000, beds: 1, baths: 1, toilets: 1, size: 60,
    floor: "7th of 12", furnished: "Unfurnished", available: "Now", built: 2022, parking: "1 space", serviceCharge: 0,
    checked: "2 Dec", officer: "Joyce W.", pano: "living-empty",
    agent: { name: "Brian Otieno", rating: 4.7, reviews: 29, deals: 41, since: 2021, responds: "within 2 hours" },
    photos: ["westlands-1bed.jpg", R + "living-b.jpg", R + "kitchen-b.jpg", R + "bath-b.jpg", R + "dining-a.jpg"],
    about: "A one-bedroom apartment in a new tower a few minutes' walk from Sarit Centre. Floor-to-ceiling windows, an open-plan kitchen and a balcony with city views. Residents share a gym, a swimming pool and a co-working lounge on the ground floor.",
    amenities: ["Swimming pool", "Gym", "Co-working lounge", "Balcony with city views", "Backup generator", "Borehole water", "High-speed lifts", "24/7 security", "1 parking space"],
    nearby: [["Sarit Centre", "0.5 km"], ["Westgate Mall", "1.1 km"], ["Nairobi CBD", "4.2 km"], ["Aga Khan University Hospital", "2.4 km"]],
  },
  {
    id: "kileleshwa-3bed", city: "nairobi", type: "Townhouse", title: "3 bedroom townhouse with DSQ", area: "Kileleshwa",
    street: "Off Othaya Road", lat: -1.2780, lon: 36.7740, price: 120000, beds: 3, baths: 3, toilets: 4, size: 180,
    floor: "Ground and 1st", furnished: "Unfurnished", available: "15 Jan 2027", built: 2018, parking: "2 spaces", serviceCharge: 0,
    checked: "29 Nov", officer: "Peter M.", pano: "living-empty",
    agent: { name: "Faith Njeri", rating: 4.9, reviews: 52, deals: 66, since: 2019, responds: "within an hour" },
    photos: ["kileleshwa-3bed.jpg", R + "living-d.jpg", R + "dining-a.jpg", R + "kitchen-a.jpg", R + "bed-a.jpg", R + "bath-c.jpg", R + "bed-b.jpg"],
    about: "A three-bedroom townhouse in a compound of five, with a small private garden and a detached servant quarter (DSQ). Downstairs is a lounge, dining area, kitchen and guest toilet; upstairs are three bedrooms, two of them en-suite. Water is from a borehole with storage tanks.",
    amenities: ["DSQ (servant quarter)", "Private garden", "Two bedrooms en-suite", "Guest toilet", "Borehole and water storage", "Electric fence", "24/7 guards", "2 parking spaces"],
    nearby: [["Kasuku Centre", "0.6 km"], ["Yaya Centre", "2.0 km"], ["Nairobi CBD", "5.0 km"], ["Arboretum Forest", "2.3 km"]],
  },
  {
    id: "ruaka-studio", city: "nairobi", type: "Studio", title: "Studio with borehole water and parking", area: "Ruaka",
    street: "Off Limuru Road", lat: -1.2070, lon: 36.7780, price: 22000, beds: 1, baths: 1, toilets: 1, size: 32,
    floor: "3rd of 6", furnished: "Unfurnished", available: "Now", built: 2023, parking: "1 space", serviceCharge: 0,
    checked: "1 Dec", officer: "Peter M.", pano: "tiled-flat",
    agent: { name: "Kevin Mwangi", rating: 4.5, reviews: 14, deals: 18, since: 2024, responds: "within 3 hours" },
    photos: ["ruaka-studio.jpg", R + "empty-a.jpg", R + "kitchen-c.jpg", R + "bath-b.jpg"],
    about: "A studio apartment in a new six-storey block, close to Ruaka town and Limuru Road matatu stages. The studio has a kitchenette, a separate shower room and a small balcony. The building has borehole water, a token electricity meter per unit and secure parking.",
    amenities: ["Borehole water", "Token electricity meter", "Kitchenette", "Small balcony", "Secure parking", "CCTV"],
    nearby: [["Ruaka town centre", "0.5 km"], ["Two Rivers Mall", "2.6 km"], ["Village Market", "6.0 km"], ["Limuru Road matatu stage", "0.4 km"]],
  },
  {
    id: "kilimani-studio", city: "nairobi", type: "Bedsitter", title: "Bright bedsitter off Argwings Kodhek", area: "Kilimani",
    street: "Off Argwings Kodhek Road", lat: -1.2950, lon: 36.7880, price: 35000, beds: 1, baths: 1, toilets: 1, size: 28,
    floor: "2nd of 5", furnished: "Unfurnished", available: "15 Dec 2026", built: 2017, parking: "None", serviceCharge: 0,
    checked: "30 Nov", officer: "Joyce W.", pano: "tiled-flat",
    agent: { name: "Mercy Achieng", rating: 4.6, reviews: 22, deals: 30, since: 2022, responds: "within 2 hours" },
    photos: ["kilimani-studio.jpg", R + "kitchen-c.jpg", R + "bath-b.jpg", R + "empty-a.jpg"],
    about: "A bright bedsitter with large windows, a kitchenette along one wall and a separate bathroom. It is a short walk to Yaya Centre and matatus on Argwings Kodhek Road. Water is reliable from a borehole, and there is a caretaker on site.",
    amenities: ["Large windows", "Kitchenette", "Separate bathroom", "Borehole water", "Token electricity meter", "Caretaker on site"],
    nearby: [["Yaya Centre", "0.5 km"], ["Argwings Kodhek matatu stage", "0.3 km"], ["Nairobi CBD", "3.6 km"], ["Adlife Plaza", "1.0 km"]],
  },
  {
    id: "lavington-3bed", city: "nairobi", type: "Short-let", title: "Furnished 3 bedroom, weekly or monthly", area: "Lavington",
    street: "Off James Gichuru Road", lat: -1.2780, lon: 36.7690, price: 250000, beds: 3, baths: 3, toilets: 4, size: 170,
    floor: "4th of 6", furnished: "Fully furnished", available: "Now", built: 2021, parking: "2 spaces", serviceCharge: 0,
    checked: "28 Nov", officer: "Peter M.", pano: "furnished-suite", minStay: "1 month",
    agent: { name: "Daniel Kiprop", rating: 4.8, reviews: 40, deals: 58, since: 2020, responds: "within an hour" },
    photos: ["lavington-3bed.jpg", R + "living-c.jpg", R + "dining-b.jpg", R + "kitchen-b.jpg", R + "bed-a.jpg", R + "bath-a.jpg", R + "bed-b.jpg"],
    about: "A fully furnished three-bedroom apartment let by the month, with electricity, Wi-Fi, DSTV and twice-weekly cleaning included. The living room opens onto a wide balcony, and the kitchen is fully equipped. The building has a heated pool, a gym and backup power.",
    amenities: ["Electricity, Wi-Fi and DSTV included", "Twice-weekly cleaning", "Fully furnished", "Equipped kitchen", "Wide balcony", "Heated pool", "Gym", "Backup generator", "2 parking spaces"],
    nearby: [["Lavington Mall", "0.7 km"], ["The Junction Mall", "2.5 km"], ["Nairobi CBD", "6.2 km"], ["Valley Arcade", "1.2 km"]],
  },
];

const REVIEW_POOL = [
  ["Ngozi", "Nov 2026", "Showed up on time, and the flat was exactly like the photos. No surprise fees at signing."],
  ["Samuel", "Oct 2026", "Answered every question about water and light before I even asked. Smooth move-in."],
  ["Amina", "Oct 2026", "Took me to two other options when the first didn't suit. Very patient."],
  ["Kevin", "Sep 2026", "Paperwork was ready the same week. Deposit release was easy when I moved."],
];

function annualised(l) {
  return l.city === "lagos" && (l.per || CITIES[l.city].per) === "month" ? l.price * 12 : l.price;
}

function perLabel(l) {
  return l.per || CITIES[l.city].per;
}

function icon(id, size = 16) {
  return `<svg width="${size}" height="${size}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
}

function photoSrc(p) {
  return "assets/photos/" + p;
}

function cardHTML(l, i = 0) {
  const c = CITIES[l.city];
  return `
    <article class="card">
      <div class="card-photo">
        <img src="${photoSrc(l.photos[0])}" alt="${l.title} in ${l.area}" loading="${i < 4 ? "eager" : "lazy"}" width="800" height="600">
        <span class="badge">${icon("check", 14)}Verified ${l.checked}</span>
        <button type="button" class="save" aria-label="Save ${l.title}" aria-pressed="false" data-id="${l.id}">${icon("heart", 24)}</button>
      </div>
      <div class="card-body">
        <p class="price">${c.fmt(l.price)} <small>/ ${perLabel(l)}</small></p>
        <p class="ptype">${l.type}</p>
        <h3 class="title">${l.title}</h3>
        <p class="loc">${icon("pin", 15)}${l.area}, ${c.name}</p>
        <p class="facts"><span>${icon("bed", 17)}${l.beds} ${l.beds === 1 ? "bed" : "beds"}</span><span>${icon("bath", 17)}${l.baths} ${l.baths === 1 ? "bath" : "baths"}</span></p>
        <p class="agent">${icon("star", 14)}<strong>${l.agent.rating}</strong> ${l.agent.name}</p>
      </div>
      <a class="card-link" href="listing.html?id=${l.id}" aria-label="View ${l.title}, ${l.area}"></a>
    </article>`;
}

// Saved homes persist in this browser only.
const Saved = {
  key: "verent-saved",
  all() { try { return new Set(JSON.parse(localStorage.getItem(this.key) || "[]")); } catch { return new Set(); } },
  has(id) { return this.all().has(id); },
  toggle(id) { const s = this.all(); s.has(id) ? s.delete(id) : s.add(id); localStorage.setItem(this.key, JSON.stringify([...s])); return s.has(id); },
};

function syncSaved(root) {
  root.querySelectorAll(".save").forEach((b) => b.setAttribute("aria-pressed", String(Saved.has(b.dataset.id))));
}

function wireSaveButtons(root) {
  syncSaved(root);
  root.addEventListener("click", (e) => {
    const btn = e.target.closest(".save");
    if (!btn) return;
    e.preventDefault();
    btn.setAttribute("aria-pressed", String(Saved.toggle(btn.dataset.id)));
  });
}
