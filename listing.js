// Verent listing page. Reads ?id= and renders that home from LISTINGS in common.js.

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const L = LISTINGS.find((l) => l.id === params.get("id")) || LISTINGS[0];
const C = CITIES[L.city];
const per = perLabel(L);
const isLagos = L.city === "lagos";
const isShortlet = L.type === "Short-let";
const photos = L.photos.map(photoSrc);
const money = C.fmt;

document.title = `${L.title}, ${L.area}, ${C.name} | Verent`;

/* Header */
$("crumbs").innerHTML = `<a href="index.html">Home</a><span aria-hidden="true">/</span><a href="index.html#listings">${C.name}</a><span aria-hidden="true">/</span><span>${L.area}</span>`;
$("lp-title").textContent = L.title;
$("lp-addr").innerHTML = `<span class="addr-text">${icon("pin", 16)}${L.street}, ${L.area}, ${C.name}</span><span class="dot-sep" aria-hidden="true"></span><span class="lp-verified">${icon("check", 14)}Verified ${L.checked} 2026</span>`;

/* Gallery: one large photo and four small, Airbnb-style */
const shown = photos.slice(0, 5);
$("gallery").innerHTML = shown.map((src, i) => `
  <button type="button" class="g-item g-${i}" data-i="${i}" aria-label="Open photo ${i + 1} of ${photos.length}">
    <img src="${src}" alt="" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>
  </button>`).join("") + `
  <div class="g-buttons">
    <button type="button" class="g-btn" id="g-tour">${icon("360", 18)}360° tour</button>
    <button type="button" class="g-btn" id="g-all">${icon("grid", 18)}Show all ${photos.length} photos</button>
  </div>`;
$("gallery").classList.toggle("g-few", shown.length < 5);

/* Key facts */
const facts = [
  ["Rent", `${money(L.price)}<small> / ${per}</small>`],
  ["Bedrooms", L.beds === 1 && L.type === "Bedsitter" ? "Bedsitter" : L.beds],
  ["Bathrooms", L.baths],
  ["Size", `${L.size} m²`],
  ["Available", L.available],
];
$("keyfacts").innerHTML = facts.map(([k, v]) => `<div><span>${k}</span><strong>${v}</strong></div>`).join("");

/* Verification record */
$("verify").innerHTML = `
  <div class="verify-head"><span class="verify-badge">${icon("check", 16)}</span><div><h2>Verified by Verent on ${L.checked} 2026</h2><p>Field officer ${L.officer} visited this home in person.</p></div></div>
  <ul>
    <li>${icon("check", 16)}Home exists and is available on the date shown</li>
    <li>${icon("check", 16)}Owner confirmed with title documents or a management letter</li>
    <li>${icon("check", 16)}Rent and every fee below confirmed with the landlord</li>
    <li>${icon("check", 16)}Photos and 360° tour recorded on our visit</li>
  </ul>`;

$("about").textContent = L.about;

const details = [
  ["Property type", L.type],
  ["Furnishing", L.furnished],
  ["Floor", L.floor],
  ["Bedrooms", L.beds],
  ["Bathrooms", L.baths],
  ["Toilets", L.toilets],
  ["Size", `${L.size} m²`],
  ["Parking", L.parking],
  ["Year built", L.built],
  ["Listing ID", "VR-" + L.id.toUpperCase().replace(/-/g, "").slice(0, 8)],
];
$("details").innerHTML = details.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");

/* Pricing and fees: everything due before you move in */
let rows, note;
if (isLagos && !isShortlet) {
  rows = [
    ["Rent (1 year, paid upfront)", L.price, "Due at signing"],
    ["Agency fee (10%)", L.price * 0.10, "One-off, paid to the agent"],
    ["Legal / agreement fee (10%)", L.price * 0.10, "One-off, for the tenancy agreement"],
    ["Caution deposit", L.price * 0.10, "Refundable when you move out"],
  ];
  if (L.serviceCharge) rows.push(["Service charge (1 year)", L.serviceCharge, "Security, water treatment, common areas"]);
  note = "This is everything you pay before you get the keys. There is no inspection fee.";
} else if (isLagos && isShortlet) {
  rows = [
    ["First month's rent", L.price, "Includes power, internet and cleaning"],
    ["Caution deposit", 300000, "Refundable when you move out"],
    ["Final cleaning", 30000, "One-off"],
  ];
  note = `Minimum stay ${L.minStay}. This is everything you pay before you get the keys.`;
} else {
  const deposit = L.type === "Townhouse" ? 2 : 1;
  rows = [
    ["First month's rent", L.price, "Due at signing"],
    [`Rent deposit (${deposit} month${deposit > 1 ? "s" : ""})`, L.price * deposit, "Refundable when you move out"],
    ["Water deposit", 3000, "Refundable"],
    ["Electricity deposit", isShortlet ? 0 : 2500, isShortlet ? "Included in rent" : "Refundable"],
  ];
  if (isShortlet) rows = rows.filter((r) => r[1] > 0);
  note = isShortlet ? `Minimum stay ${L.minStay}. No agency fee: Verent agents are paid by the landlord.` : "No agency fee: Verent agents are paid by the landlord. No viewing fee.";
}
const total = rows.reduce((s, r) => s + r[1], 0);
$("pricing-note").textContent = note;
$("fees").innerHTML = `<thead><tr><th scope="col">Item</th><th scope="col">Amount</th><th scope="col">Notes</th></tr></thead><tbody>` +
  rows.map(([k, v, n]) => `<tr><td>${k}</td><td class="num">${money(v)}</td><td class="muted">${n}</td></tr>`).join("") +
  `</tbody><tfoot><tr><th scope="row">Total to move in</th><td class="num">${money(total)}</td><td class="muted">Paid through Verent and held until you get the keys</td></tr></tfoot>`;
$("paymonthly").innerHTML = isLagos && !isShortlet
  ? `${icon("cal", 22)}<div><strong>Can't pay a full year upfront?</strong><p>Pay about ${money(L.price * 1.06 / 12)} a month through our rent finance partners. Your landlord is paid the full year on day one.</p></div>`
  : `${icon("shield", 22)}<div><strong>Your money is protected</strong><p>Deposits and first rent are held by a licensed payment partner and released to the landlord only after you confirm you have the keys.</p></div>`;

/* Amenities */
$("amen").innerHTML = L.amenities.map((a) => `<li>${icon("check", 18)}${a}</li>`).join("");

/* Location: OpenStreetMap embed around the area, not the exact door */
const d = 0.012;
$("map").src = `https://www.openstreetmap.org/export/embed.html?bbox=${L.lon - d * 1.6},${L.lat - d},${L.lon + d * 1.6},${L.lat + d}&layer=mapnik&marker=${L.lat},${L.lon}`;
$("loc-note").textContent = `${L.street}, ${L.area}. The exact address is shared once your viewing is confirmed.`;
$("nearby").innerHTML = L.nearby.map(([n, dist]) => `<li><span>${n}</span><span class="muted">${dist}</span></li>`).join("");

/* Lease terms */
const terms = isShortlet
  ? [["Lease length", `Monthly, minimum ${L.minStay}`], ["Notice to leave", "7 days"], ["Utilities", "Included in rent"], ["Pets", "Not allowed"], ["Payment", "Through Verent, card or transfer"]]
  : isLagos
    ? [["Lease length", "1 year, renewable"], ["Rent paid", "Yearly upfront, or monthly with rent finance"], ["Utilities", "Prepaid meter, paid by tenant"], ["Pets", "Ask the agent"], ["Payment", "Through Verent: transfer, card, Paystack or Flutterwave"]]
    : [["Lease length", "1 year, renewable"], ["Rent paid", "Monthly, by the 5th"], ["Utilities", "Water and electricity tokens, paid by tenant"], ["Pets", "Ask the agent"], ["Payment", "Through Verent: M-Pesa, card or bank"]];
$("terms").innerHTML = terms.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");

/* Agent and reviews */
const A = L.agent;
const initials = A.name.split(" ").map((p) => p[0]).join("");
$("agent-card").innerHTML = `
  <span class="avatar" aria-hidden="true">${initials}</span>
  <div class="agent-info">
    <h3>${A.name}</h3>
    <p>${icon("star", 15)}<strong>${A.rating}</strong> from ${A.reviews} tenant reviews</p>
    <ul class="agent-stats"><li><strong>${A.deals}</strong> rentals closed on Verent</li><li><strong>${2026 - A.since}</strong> ${2026 - A.since === 1 ? "year" : "years"} on Verent</li><li>Usually responds ${A.responds}</li></ul>
    <p class="licence">${isLagos ? "Registered with LASRERA" : "Registered with the Estate Agents Registration Board"}</p>
  </div>`;
$("reviews-title").textContent = `What tenants say about ${A.name.split(" ")[0]}`;
const seed = L.id.length % REVIEW_POOL.length;
$("reviews").innerHTML = [0, 1].map((k) => REVIEW_POOL[(seed + k) % REVIEW_POOL.length]).map(([n, when, t]) => `
  <li><p class="r-head"><span class="r-av" aria-hidden="true">${n[0]}</span><strong>${n}</strong><span class="muted">${when}</span><span class="r-stars" aria-label="5 out of 5">${icon("star", 13).repeat(5)}</span></p><p>${t}</p></li>`).join("");

/* Contact card */
$("c-price").innerHTML = `${money(L.price)}<small> / ${per}</small>`;
$("c-movein").textContent = `${money(total)} total to move in`;
$("mbar-price").textContent = money(L.price);
$("mbar-per").textContent = ` / ${per}`;

const days = [];
for (let i = 1, t = new Date(); days.length < 6; i++) {
  const day = new Date(t.getFullYear(), t.getMonth(), t.getDate() + i);
  if (day.getDay() !== 0) days.push(day);
}
$("day-list").innerHTML = days.map((day, i) => `
  <label class="day"><input type="radio" name="day" value="${day.toDateString()}" ${i === 0 ? "checked" : ""}>
  <span><small>${day.toLocaleDateString("en-GB", { weekday: "short" })}</small><strong>${day.getDate()}</strong><small>${day.toLocaleDateString("en-GB", { month: "short" })}</small></span></label>`).join("");

$("viewing").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target, err = $("c-error");
  const name = f.name.value.trim(), phone = f.phone.value.trim();
  if (!name) { err.textContent = "Enter your full name."; f.name.focus(); return; }
  if (phone.replace(/\D/g, "").length < 7) { err.textContent = "Enter a phone or WhatsApp number with at least 7 digits."; f.phone.focus(); return; }
  err.textContent = "";
  const day = new Date(f.day.value).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const slot = f.time.value.split(",")[0].toLowerCase();
  f.hidden = true;
  $("c-done").hidden = false;
  $("c-done").innerHTML = `<span class="done-icon">${icon("check", 22)}</span><h2 class="c-title">Viewing requested</h2><p>${A.name.split(" ")[0]} will confirm your ${slot} viewing on ${day} by SMS or WhatsApp to ${phone}.</p><p class="muted">The exact address is sent when it's confirmed.</p>`;
});

$("msg-btn").addEventListener("click", () => {
  $("c-hint").textContent = `Messaging opens in the Verent app. For now, request a viewing and ${A.name.split(" ")[0]} will contact you.`;
});
$("call-btn").addEventListener("click", () => {
  $("c-hint").textContent = "The agent's number is shared once you request a viewing, so your number stays private too.";
});

/* Save and share */
const saveBtn = $("save-btn");
saveBtn.setAttribute("aria-pressed", String(Saved.has(L.id)));
saveBtn.querySelector("span").textContent = Saved.has(L.id) ? "Saved" : "Save";
saveBtn.addEventListener("click", () => {
  const on = Saved.toggle(L.id);
  saveBtn.setAttribute("aria-pressed", String(on));
  saveBtn.querySelector("span").textContent = on ? "Saved" : "Save";
});
$("share-btn").addEventListener("click", async () => {
  const data = { title: document.title, url: location.href };
  if (navigator.share) { try { await navigator.share(data); } catch {} return; }
  try { await navigator.clipboard.writeText(location.href); $("share-btn").querySelector("span").textContent = "Link copied"; } catch {}
});

/* Lightbox */
const lb = $("lightbox");
let cur = 0;
$("lb-thumbs").innerHTML = photos.map((src, i) => `<button type="button" data-i="${i}" aria-label="Photo ${i + 1}"><img src="${src}" alt="" loading="lazy"></button>`).join("");
function showPhoto(i) {
  cur = (i + photos.length) % photos.length;
  $("lb-img").src = photos[cur];
  $("lb-img").alt = `${L.title}, photo ${cur + 1} of ${photos.length}`;
  $("lb-count").textContent = `${cur + 1} / ${photos.length}`;
  $("lb-thumbs").querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-current", String(k === cur)));
}
function openLightbox(i) { showPhoto(i); lb.showModal(); }
$("gallery").addEventListener("click", (e) => {
  const item = e.target.closest(".g-item");
  if (item) openLightbox(+item.dataset.i);
});
$("g-all").addEventListener("click", () => openLightbox(0));
$("lb-prev").addEventListener("click", () => showPhoto(cur - 1));
$("lb-next").addEventListener("click", () => showPhoto(cur + 1));
$("lb-close").addEventListener("click", () => lb.close());
$("lb-thumbs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) showPhoto(+b.dataset.i); });
lb.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") showPhoto(cur - 1);
  if (e.key === "ArrowRight") showPhoto(cur + 1);
});

/* 360° tour with Pannellum */
const panoSrc = `assets/pano/${L.pano}.jpg`;
const panoOpts = { type: "equirectangular", panorama: panoSrc, autoLoad: true, showControls: true, compass: false, hfov: 105, autoRotate: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : -2 };
let inlineViewer = null, fullViewer = null;
$("tour-start").addEventListener("click", () => {
  $("tour-start").hidden = true;
  inlineViewer = inlineViewer || pannellum.viewer("pano-inline", panoOpts);
});
const tourbox = $("tourbox");
$("g-tour").addEventListener("click", () => {
  tourbox.showModal();
  if (!fullViewer) fullViewer = pannellum.viewer("pano-full", { ...panoOpts, autoRotate: 0 });
});
$("tour-close").addEventListener("click", () => tourbox.close());
document.querySelector("#pano-inline").style.backgroundImage = `url(${panoSrc})`;

/* Section tabs: highlight the section in view */
const tabs = [...$("lp-tabs").querySelectorAll("a")];
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) tabs.forEach((t) => t.classList.toggle("on", t.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-140px 0px -60% 0px" });
tabs.forEach((t) => { const s = document.querySelector(t.getAttribute("href")); if (s) io.observe(s); });

/* Similar homes */
const similar = LISTINGS.filter((l) => l.city === L.city && l.id !== L.id)
  .sort((a, b) => Math.abs(annualised(a) - annualised(L)) - Math.abs(annualised(b) - annualised(L))).slice(0, 4);
$("similar-title").textContent = `Similar verified homes in ${C.name}`;
$("similar").innerHTML = similar.map(cardHTML).join("");
wireSaveButtons($("similar"));
