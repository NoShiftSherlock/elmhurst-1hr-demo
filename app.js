/* Elmhurst 1925 x Vesper Commerce: 1-hour delivery mockup */
const PRODUCTS = [
  { name:"Maple Walnut Barista Edition", img:"maple.jpg", pack:"Pack of 2 · or 1 carton now", price:"From $6.99", now:true },
  { name:"Pistachio Barista Edition", img:"pistachio.jpg", pack:"Pack of 2", price:"$13.98" },
  { name:"Oat Barista Edition", img:"oat.jpg", pack:"Pack of 2", price:"$13.98" },
  { name:"Unsweetened Almond Milk", img:"almond.jpg", pack:"Pack of 2", price:"$13.98" },
  { name:"Unsweetened Cashew Milk", img:"cashew.jpg", pack:"Pack of 2", price:"$13.98" },
  { name:"Pistachio Crème Oat Creamer", img:"creamer.jpg", pack:"Pack of 2", price:"$11.98" },
  { name:"Clean Protein Sea Salt Chocolate", img:"protein.jpg", pack:"Pack of 2", price:"$9.98" },
  { name:"Brown Sugar Cold Brew Latte", img:"coldbrew.jpg", pack:"Pack of 2", price:"$9.98" },
];
const NOW_PRODUCTS = [
  { name:"Maple Walnut Barista Edition", img:"maple.jpg", size:"1 carton · 32oz", price:"$6.99", state:"near", note:"In stock near you" },
  { name:"Maple Walnut Barista Edition", img:"maple.jpg", size:"2 cartons · 32oz each", price:"$13.98", state:"near", note:"In stock near you" },
  { name:"Unsweetened Almond Milk", img:"almond.jpg", size:"1 carton · 32oz", price:"$6.99", state:"far", note:"Select areas only" },
  { name:"Unsweetened Cashew Milk", img:"cashew.jpg", size:"1 carton · 32oz", price:"$6.99", state:"far", note:"Select areas only" },
];
const cardHTML = p => `
  <${p.now ? 'a href="product.html"' : 'div'} class="card">
    <div class="thumb"><div class="badges">${p.now ? '<span class="tag onehr">⚡ 1 hour</span>' : ''}</div><img src="assets/${p.img}" alt="${p.name}" loading="lazy" /></div>
    <div class="body"><h3>${p.name}</h3><div class="pack">${p.pack}</div><div class="price">${p.price}</div><span class="btn btn-dark btn-block">${p.now ? "Choose delivery" : "Choose options"}</span></div>
  </${p.now ? 'a' : 'div'}>`;
const nowCardHTML = p => `
  <div class="now-card ${p.state}">
    <div class="now-thumb">${p.state === "near" ? `<button class="now-add" onclick="addToCart(${parseInt(p.size)})" aria-label="Add ${p.name}, ${p.size}">Add</button>` : ""}<img src="assets/${p.img}" alt="${p.name}" loading="lazy" /></div>
    <div class="now-body"><div class="now-note">${p.state === "near" ? "⚡ " : ""}${p.note}</div><h3>${p.name}</h3><div class="now-foot"><span class="now-size">${p.size}</span><span class="now-price">${p.price}</span></div></div>
  </div>`;
const $id = id => document.getElementById(id);

document.addEventListener("DOMContentLoaded", () => {
  if ($id("prodGrid")) $id("prodGrid").innerHTML = PRODUCTS.map(cardHTML).join("");
  if ($id("nowGrid")) $id("nowGrid").innerHTML = NOW_PRODUCTS.map(nowCardHTML).join("");
  setCartCount(CART.qty);
  if ($id("sumTotal")) { CO.subtotal = CART.qty * CART.unit; if (CO.subtotal >= FREE_AT) { const s = document.querySelector("#shipOpts .co-opt:not(.onehr)"); s.dataset.cost = "0"; s.querySelector(".amt").textContent = "FREE"; } $id("coQty").textContent = CART.qty; $id("coLine").textContent = $id("coSub").textContent = "$" + CO.subtotal.toFixed(2); updateCheckoutTotals(); }
});

function setCartCount(n) { sessionStorage.setItem("elmQty", n); document.querySelectorAll(".cart-count").forEach(e => e.textContent = n); }
let mode = "onehr";
function addToCart(n) { CART.qty += n || (mode === "onehr" ? 1 : 2); setCartCount(CART.qty); toast("Added to cart"); if ($id("cartDrawer")) renderCart(); }
function checkAvailability() { $id("availResult").classList.add("show"); }
function nowCheck() { $id("nowAddrState").classList.add("show"); }
function pdpCheck() { $id("pdpAvail").style.display = "block"; }
function swap(b) { $id("pdpMain").src = b.querySelector("img").src; }

const BTN = { onehr:"Add to cart · $6.99", subscribe:"Subscribe · $12.58", once:"Add to cart · $13.98" };
function setMode(m) {
  mode = m;
  document.querySelectorAll(".plan").forEach(b => b.classList.toggle("active", b.dataset.mode === m));
  $id("addBtn").textContent = BTN[m];
}

const CO = { subtotal: 13.98, ship: 7, label: "1-Hour Delivery" };
function selectShip(el) {
  document.querySelectorAll("#shipOpts .co-opt").forEach(o => o.classList.remove("selected"));
  el.classList.add("selected");
  CO.ship = parseFloat(el.dataset.cost); CO.label = el.dataset.label;
  const hr = el.classList.contains("onehr");
  $id("routeNote").style.display = hr ? "flex" : "none";
  $id("etaBadge").style.display = hr ? "inline-flex" : "none";
  updateCheckoutTotals();
}
function updateCheckoutTotals() {
  const t = "$" + (CO.subtotal + CO.ship).toFixed(2);
  $id("sumShipLabel").textContent = CO.label; $id("sumShip").textContent = CO.ship ? "$" + CO.ship.toFixed(2) : "FREE";
  $id("sumTotal").textContent = t; $id("placeBtn").textContent = "Place order · " + t;
}
function placeOrder() {
  toast(document.querySelector("#shipOpts .onehr.selected") ? "Demo: order sent to the nearest Gopuff ⚡" : "Demo: order placed, ships from Elmhurst");
}

const CART = { unit: 6.99, qty: +sessionStorage.getItem("elmQty") || 2 }, FREE_AT = 75;
function injectCart() {
  if ($id("cartDrawer")) return;
  const w = document.createElement("div");
  w.innerHTML = `<div class="cart-overlay" id="cartOverlay" onclick="closeCart()"></div>
    <aside class="cart-drawer" id="cartDrawer" aria-label="Your cart">
      <div class="cart-head"><h2>Your cart <span id="cartQtyHead"></span></h2><button class="cart-close" onclick="closeCart()" aria-label="Close cart">✕</button></div>
      <div class="ship-meter"><div id="meterMsg"></div><div class="bar"><i id="meterFill"></i></div></div>
      <div class="cart-eligible"><span>⚡</span> <span>Eligible for <b>1-hour delivery</b> from a Gopuff near you.</span></div>
      <div class="cart-body" id="cartBody"></div>
      <div class="cart-foot"><button class="cart-checkout" id="cartCheckoutBtn" onclick="location.href='checkout.html'"></button><div class="cart-fineprint">Choose 1-hour or standard shipping at checkout.</div></div>
    </aside>`;
  document.body.appendChild(w); renderCart();
}
function renderCart() {
  const t = CART.qty * CART.unit, left = FREE_AT - t;
  $id("meterMsg").innerHTML = left > 0 ? `Add <b>$${left.toFixed(2)}</b> for free standard shipping` : `<b>Free standard shipping unlocked</b>`;
  $id("meterFill").style.width = Math.min(100, t / FREE_AT * 100) + "%";
  $id("cartBody").innerHTML = `<div class="cart-line"><div class="im"><img src="assets/maple.jpg" alt="" /></div><div class="info"><h3>Maple Walnut Barista Edition</h3><div class="pr">$${CART.unit.toFixed(2)} · 32oz carton</div><div class="qty-row2"><div class="cart-stepper"><button onclick="cartQty(-1)" aria-label="Remove one">−</button><span>${CART.qty}</span><button onclick="cartQty(1)" aria-label="Add one">+</button></div></div></div></div>`;
  $id("cartQtyHead").textContent = `(${CART.qty})`;
  $id("cartCheckoutBtn").textContent = `Checkout · $${t.toFixed(2)}`;
  setCartCount(CART.qty);
}
function openCart() { injectCart(); renderCart(); requestAnimationFrame(() => { $id("cartOverlay").classList.add("open"); $id("cartDrawer").classList.add("open"); }); }
function closeCart() { $id("cartOverlay").classList.remove("open"); $id("cartDrawer").classList.remove("open"); }
function cartQty(d) { CART.qty = Math.max(1, CART.qty + d); renderCart(); }

function openMenu() {
  if (!$id("mobileMenu")) {
    const w = document.createElement("div");
    w.innerHTML = `<div class="menu-overlay" id="menuOverlay" onclick="closeMenu()"></div><nav class="mobile-menu" id="mobileMenu" aria-label="Menu"><div class="mm-head"><img src="assets/logo.png" alt="Elmhurst 1925" /><button class="mm-close" onclick="closeMenu()" aria-label="Close menu">✕</button></div><div class="mm-links"><a href="index.html#shop" onclick="closeMenu()">Shop</a><a href="#">About</a><a href="#">Find Us</a><a href="#">Recipes</a><a href="#">Subscribe &amp; Save</a><a href="elmhurst-now.html" class="now-link">⚡ Elmhurst Now</a></div></nav>`;
    document.body.appendChild(w);
  }
  requestAnimationFrame(() => { $id("menuOverlay").classList.add("open"); $id("mobileMenu").classList.add("open"); });
}
function closeMenu() { $id("menuOverlay").classList.remove("open"); $id("mobileMenu").classList.remove("open"); }

function toast(msg) {
  let t = $id("__toast");
  if (!t) { t = document.createElement("div"); t.id = "__toast"; t.setAttribute("role","status"); document.body.appendChild(t); }
  t.textContent = msg; t.style.opacity = "1"; clearTimeout(t._h); t._h = setTimeout(() => t.style.opacity = "0", 2600);
}
