/* ---------- Data ---------- */
const CATEGORIES = [
  { name: "All", icon: "🍽️" }, { name: "Biryani", icon: "🍛" }, { name: "Pizza", icon: "🍕" },
  { name: "Burger", icon: "🍔" }, { name: "North Indian", icon: "🍲" }, { name: "South Indian", icon: "🥞" },
  { name: "Chinese", icon: "🥡" }, { name: "Desserts", icon: "🍰" }
];

let RESTAURANTS = [
  { id: 1, name: "Royal Biryani House", cuisine: ["Biryani", "North Indian"], rating: 4.4, time: 32, cost: 400, veg: false, offer: "20% OFF up to ₹100", icon: "🍛", color: "#ffe0b2",
    menu: [["Chicken Dum Biryani", 289, 0], ["Mutton Biryani", 389, 0], ["Paneer Biryani", 249, 1], ["Raita", 49, 1]] },
  { id: 2, name: "Pizza Corner", cuisine: ["Pizza"], rating: 4.2, time: 28, cost: 500, veg: false, offer: "Buy 1 Get 1", icon: "🍕", color: "#ffcdd2",
    menu: [["Margherita", 199, 1], ["Pepperoni Pizza", 349, 0], ["Farmhouse", 299, 1], ["Garlic Bread", 129, 1]] },
  { id: 3, name: "Burger Barn", cuisine: ["Burger"], rating: 3.9, time: 22, cost: 300, veg: false, offer: "₹125 OFF above ₹249", icon: "🍔", color: "#fff9c4",
    menu: [["Aloo Tikki Burger", 99, 1], ["Chicken Zinger", 169, 0], ["Peri Peri Fries", 89, 1], ["Cold Coffee", 109, 1]] },
  { id: 4, name: "Udupi Tiffins", cuisine: ["South Indian"], rating: 4.6, time: 25, cost: 200, veg: true, offer: "Free delivery", icon: "🥞", color: "#c8e6c9",
    menu: [["Masala Dosa", 80, 1], ["Idli Vada (3 pcs)", 70, 1], ["Ghee Pongal", 90, 1], ["Filter Coffee", 35, 1]] },
  { id: 5, name: "Dragon Wok", cuisine: ["Chinese"], rating: 4.1, time: 35, cost: 450, veg: false, offer: "15% OFF", icon: "🥡", color: "#ffccbc",
    menu: [["Veg Hakka Noodles", 169, 1], ["Chicken Manchurian", 219, 0], ["Schezwan Fried Rice", 189, 1], ["Spring Rolls", 129, 1]] },
  { id: 6, name: "Punjab Tadka", cuisine: ["North Indian"], rating: 4.5, time: 38, cost: 550, veg: false, offer: "₹75 OFF above ₹349", icon: "🍲", color: "#ffe0b2",
    menu: [["Butter Chicken", 329, 0], ["Dal Makhani", 229, 1], ["Paneer Tikka Masala", 269, 1], ["Butter Naan", 45, 1]] },
  { id: 7, name: "Sweet Tooth", cuisine: ["Desserts"], rating: 4.7, time: 20, cost: 250, veg: true, offer: "Flat ₹50 OFF", icon: "🍰", color: "#f8bbd0",
    menu: [["Chocolate Truffle Cake", 149, 1], ["Gulab Jamun (2)", 69, 1], ["Brownie Sundae", 159, 1], ["Rasmalai", 99, 1]] },
  { id: 8, name: "Green Bowl", cuisine: ["North Indian", "Chinese"], rating: 3.8, time: 30, cost: 350, veg: true, offer: "10% OFF", icon: "🥗", color: "#dcedc8",
    menu: [["Rajma Chawal", 149, 1], ["Veg Thali", 199, 1], ["Chilli Paneer", 179, 1], ["Sweet Lassi", 69, 1]] }
];

/* ---------- State ---------- */
const state = { cat: "All", q: "", veg: false, rated: false, sort: "rel", coupon: "", cart: {} }; // cart: key -> {rid, name, price, veg, qty}
const $ = id => document.getElementById(id);
const money = n => "₹" + n;

/* ---------- Listing ---------- */
function renderCats() {
  $("cats").innerHTML = CATEGORIES.map(c =>
    `<button class="cat ${c.name === state.cat ? "on" : ""}" data-cat="${c.name}"><div class="ico">${c.icon}</div>${c.name}</button>`).join("");
}

function renderGrid() {
  let list = RESTAURANTS.filter(r => {
    const q = state.q.toLowerCase();
    const matchQ = !q || r.name.toLowerCase().includes(q) || r.cuisine.some(c => c.toLowerCase().includes(q)) || r.menu.some(m => m[0].toLowerCase().includes(q));
    return matchQ && (state.cat === "All" || r.cuisine.includes(state.cat)) && (!state.veg || r.veg) && (!state.rated || r.rating >= 4);
  });
  const sorts = { rating: (a, b) => b.rating - a.rating, time: (a, b) => a.time - b.time, cost: (a, b) => a.cost - b.cost };
  if (sorts[state.sort]) list.sort(sorts[state.sort]);

  $("count").textContent = `${list.length} restaurant${list.length === 1 ? "" : "s"} to explore`;
  $("grid").innerHTML = list.length ? list.map(r => `
    <article class="card" tabindex="0" data-id="${r.id}">
      <div class="img" style="background:${r.color}">${r.icon}<div class="offer">${r.offer}</div></div>
      <h3>${r.name}</h3>
      <div class="meta"><span class="rate">★ ${r.rating}</span>${r.time} mins</div>
      <div class="sub">${r.cuisine.join(", ")}</div>
      <div class="sub">₹${r.cost} for two</div>
    </article>`).join("") : `<div class="empty">No restaurants match. Try clearing a filter.</div>`;
}

/* ---------- Menu modal ---------- */
function openMenu(id) {
  const r = RESTAURANTS.find(x => x.id === id);
  $("menuBody").innerHTML = `
    <div class="mhead"><div class="mico" style="background:${r.color}">${r.icon}</div><div><h2>${r.name}</h2><p>${r.cuisine.join(", ")} · ★ ${r.rating} · ${r.time} mins · ₹${r.cost} for two</p></div></div>
    ${r.menu.map((m, i) => {
      const key = `${r.id}-${i}`, q = state.cart[key]?.qty || 0;
      return `<div class="item"><div><h4><span class="veg ${m[2] ? "" : "nv"}"></span>${m[0]}</h4><div class="sub">${money(m[1])}</div></div>
        <div data-ctl="${key}">${ctl(key, q)}</div></div>`;
    }).join("")}`;
  $("menuBody").dataset.rid = id;
  show("menuModal");
}

const ctl = (key, q) => q
  ? `<span class="qty"><button data-dec="${key}">−</button>${q}<button data-inc="${key}">+</button></span>`
  : `<button class="add" data-inc="${key}">ADD</button>`;

/* ---------- Cart ---------- */
function change(key, d) {
  const [rid, i] = key.split("-").map(Number);
  const r = RESTAURANTS.find(x => x.id === rid), m = r.menu[i];
  const existing = state.cart[key];
  if (!existing && d > 0) {
    const other = Object.values(state.cart)[0];
    if (other && other.rid !== rid) { state.cart = {}; toast("Cart reset: one restaurant per order"); }
    state.cart[key] = { rid, name: m[0], price: m[1], veg: m[2], qty: 1 };
  } else if (existing) {
    existing.qty += d;
    if (existing.qty <= 0) delete state.cart[key];
  }
  save(); updateCount();
  document.querySelectorAll(`[data-ctl="${key}"]`).forEach(el => el.innerHTML = ctl(key, state.cart[key]?.qty || 0));
  if ($("cartDrawer").classList.contains("show")) renderCart();
}

const COUPONS = { BITEZY50: s => Math.min(Math.round(s * 0.5), 100), FIRST75: s => (s >= 199 ? 75 : 0) };
const feeFor = sub => (sub >= 399 ? 0 : 30);

function renderCart() {
  const items = Object.entries(state.cart);
  if (!items.length) { $("cartBody").innerHTML = `<div class="done"><div>🛒</div><h3>Your cart is empty</h3><p class="sub">Add something tasty from a restaurant.</p></div>`; return; }
  const sub = items.reduce((s, [, i]) => s + i.price * i.qty, 0), fee = feeFor(sub), tax = Math.round(sub * 0.05);
  const disc = state.coupon ? COUPONS[state.coupon](sub) : 0;
  const rname = RESTAURANTS.find(r => r.id === items[0][1].rid).name;
  $("cartBody").innerHTML = `<div class="sub" style="margin-bottom:6px">From <b>${rname}</b></div>
    ${items.map(([k, i]) => `<div class="crow"><span><span class="veg ${i.veg ? "" : "nv"}"></span>${i.name}</span>
      <span class="qty"><button data-dec="${k}">−</button>${i.qty}<button data-inc="${k}">+</button></span><b>${money(i.price * i.qty)}</b></div>`).join("")}
    <div class="cpn"><input id="cpn" placeholder="Coupon code" value="${state.coupon}"><button id="applyCpn">Apply</button></div>
    <div class="bill"><div><span>Item total</span><span>${money(sub)}</span></div>
    <div><span>Delivery fee</span><span>${fee ? money(fee) : "FREE"}</span></div><div><span>Taxes (5%)</span><span>${money(tax)}</span></div>
    ${disc ? `<div class="disc"><span>Coupon ${state.coupon}</span><span>−${money(disc)}</span></div>` : ""}
    <div class="tot"><span>To pay</span><span>${money(sub + fee + tax - disc)}</span></div>
    <button class="order" id="placeOrder">Place order</button></div>`;
}

function applyCoupon() {
  const code = $("cpn").value.trim().toUpperCase();
  if (COUPONS[code]) { state.coupon = code; toast("Coupon applied 🎉"); }
  else { state.coupon = ""; toast("Invalid code. Try BITEZY50"); }
  renderCart();
}

async function placeOrder() {
  const items = Object.entries(state.cart).map(([k, i]) => ({ rid: i.rid, index: +k.split("-")[1], qty: i.qty }));
  let info = "Order saved locally (server offline).";
  try {
    const res = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items, address: $("locText").textContent, coupon: state.coupon }) });
    if (!res.ok) throw new Error();
    const o = await res.json();
    info = `Order #${o.id} · Total ${money(o.total)}`;
  } catch (e) {}
  state.cart = {}; state.coupon = ""; save(); updateCount();
  trackOrder(info);
}

function trackOrder(info) {
  const labels = ["Order confirmed", "Preparing your food", "Out for delivery", "Delivered. Enjoy!"];
  let n = 0;
  const draw = () => $("cartBody").innerHTML = `<div class="done"><div>${["✅", "👨‍🍳", "🛵", "🎉"][n]}</div><h3>${labels[n]}</h3>
    <p class="sub">${info}</p><ul class="steps">${labels.map((l, i) => `<li class="${i <= n ? "on" : ""} ${i === n ? "now" : ""}">${l}</li>`).join("")}</ul></div>`;
  draw();
  const t = setInterval(() => { n++; if (n > 3 || !$("cartDrawer").classList.contains("show")) return clearInterval(t); draw(); if (n === 3) clearInterval(t); }, 3000);
}

function updateCount() {
  const v = Object.values(state.cart), n = v.reduce((s, i) => s + i.qty, 0), t = v.reduce((s, i) => s + i.qty * i.price, 0);
  $("cartCount").textContent = n; $("fbInfo").textContent = `${n} item${n === 1 ? "" : "s"} · ${money(t)}`;
  $("fbar").classList.toggle("show", n > 0);
}
const save = () => { try { localStorage.setItem("bitezy-cart", JSON.stringify(state.cart)); } catch (e) {} };
const load = () => { try { state.cart = JSON.parse(localStorage.getItem("bitezy-cart")) || {}; } catch (e) {} };

/* ---------- UI helpers ---------- */
function show(id) { $(id).classList.add("show"); $("overlay").classList.add("show"); $(id).setAttribute("aria-hidden", "false"); }
function closeAll() { document.querySelectorAll(".modal,.drawer,.overlay").forEach(e => e.classList.remove("show")); }
let tt; function toast(msg) { const t = $("toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200); }

/* ---------- Events ---------- */
document.addEventListener("click", e => {
  const t = e.target;
  if (t.closest("[data-cat]")) { state.cat = t.closest("[data-cat]").dataset.cat; renderCats(); renderGrid(); }
  else if (t.closest(".card")) openMenu(+t.closest(".card").dataset.id);
  else if (t.dataset.inc) change(t.dataset.inc, 1);
  else if (t.dataset.dec) change(t.dataset.dec, -1);
  else if (t.id === "placeOrder") placeOrder();
  else if (t.id === "applyCpn") applyCoupon();
  else if (t.closest("#cartBtn, #fbar")) { renderCart(); closeAll(); show("cartDrawer"); }
  else if (t.id === "locBtn" || t.closest("#locBtn")) {
    const v = prompt("Enter your delivery area:", $("locText").textContent);
    if (v && v.trim()) $("locText").textContent = v.trim();
  }
  else if (t.id === "overlay" || t.hasAttribute("data-close")) closeAll();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeAll();
  if (e.key === "Enter" && e.target.classList.contains("card")) openMenu(+e.target.dataset.id);
});
$("search").addEventListener("input", e => { state.q = e.target.value; renderGrid(); });
$("vegOnly").addEventListener("change", e => { state.veg = e.target.checked; renderGrid(); });
$("rated").addEventListener("change", e => { state.rated = e.target.checked; renderGrid(); });
$("sort").addEventListener("change", e => { state.sort = e.target.value; renderGrid(); });

/* ---------- Init ---------- */
load(); updateCount(); renderCats();
// Load restaurants from the backend; fall back to the data above if the server is offline
fetch("/api/restaurants").then(r => r.json()).then(d => { RESTAURANTS = d; }).catch(() => {}).finally(renderGrid);
