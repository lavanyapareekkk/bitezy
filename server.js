const express = require("express");
const fs = require("fs");
const path = require("path");
const RESTAURANTS = require("./data");

const app = express();
const PORT = process.env.PORT || 3000;
const ORDERS_FILE = path.join(__dirname, "orders.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ---- helpers: orders persist in orders.json ----
const readOrders = () => { try { return JSON.parse(fs.readFileSync(ORDERS_FILE, "utf8")); } catch { return []; } };
const writeOrders = o => fs.writeFileSync(ORDERS_FILE, JSON.stringify(o, null, 2));

// ---- GET all restaurants (optional ?q=, ?veg=true, ?cuisine=) ----
app.get("/api/restaurants", (req, res) => {
  let list = RESTAURANTS;
  const { q, veg, cuisine } = req.query;
  if (q) list = list.filter(r => (r.name + r.cuisine.join(" ")).toLowerCase().includes(q.toLowerCase()));
  if (veg === "true") list = list.filter(r => r.veg);
  if (cuisine) list = list.filter(r => r.cuisine.includes(cuisine));
  res.json(list);
});

// ---- GET one restaurant ----
app.get("/api/restaurants/:id", (req, res) => {
  const r = RESTAURANTS.find(x => x.id === +req.params.id);
  r ? res.json(r) : res.status(404).json({ error: "Restaurant not found" });
});

// ---- POST a new order: body { items:[{rid,index,qty}], address } ----
// Prices are recalculated on the server so the client can't change them.
app.post("/api/orders", (req, res) => {
  const { items, address, coupon } = req.body || {};
  if (!Array.isArray(items) || !items.length) return res.status(400).json({ error: "Cart is empty" });
  const rid = items[0].rid;
  const rest = RESTAURANTS.find(r => r.id === rid);
  if (!rest || items.some(i => i.rid !== rid)) return res.status(400).json({ error: "Order must be from one restaurant" });

  let subtotal = 0;
  const lines = [];
  for (const i of items) {
    const m = rest.menu[i.index];
    if (!m || !Number.isInteger(i.qty) || i.qty < 1) return res.status(400).json({ error: "Invalid item" });
    subtotal += m[1] * i.qty;
    lines.push({ name: m[0], price: m[1], qty: i.qty });
  }
  const COUPONS = { BITEZY50: s => Math.min(Math.round(s * 0.5), 100), FIRST75: s => (s >= 199 ? 75 : 0) };
  const fee = subtotal >= 399 ? 0 : 30, tax = Math.round(subtotal * 0.05);
  const discount = COUPONS[coupon] ? COUPONS[coupon](subtotal) : 0;
  const orders = readOrders();
  const order = { id: 1000 + orders.length + 1, restaurant: rest.name, items: lines, subtotal, fee, tax, discount, coupon: coupon || null,
    total: subtotal + fee + tax - discount, address: address || "N/A", status: "Preparing", placedAt: new Date().toISOString() };
  orders.push(order);
  writeOrders(orders);
  res.status(201).json(order);
});

// ---- GET all orders / one order ----
app.get("/api/orders", (req, res) => res.json(readOrders()));
app.get("/api/orders/:id", (req, res) => {
  const o = readOrders().find(x => x.id === +req.params.id);
  o ? res.json(o) : res.status(404).json({ error: "Order not found" });
});

app.listen(PORT, () => console.log(`Bitezy running at http://localhost:${PORT}`));
