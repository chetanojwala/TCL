// ══════════════════════════════════════════════
//  FULL JS (data + app logic + order history)
// ══════════════════════════════════════════════

// ── DATA ──
const menuItems = [
  { id: 'cold-coffee', name: 'Cold coffee', img: 'CC.jpg', type: 'sub', category: 'cold-coffee' },
  { id: 'hot-coffee',  name: 'Hot coffee',  img: 'HC.jpg', type: 'sub', category: 'hot-coffee' },
  { id: 'milkshakes',  name: 'Milkshakes',  img: 'MS.jpg', type: 'sub', category: 'milkshakes' },
  { id: 'lemonade',    name: 'Lemonade',    img: 'L.jpg',  type: 'direct', price: 120 },
  { id: 'pizza',       name: 'Chicken cheese pizza', img: 'CCP.jpg', type: 'sub', category: 'pizza' },
  { id: 'pasta',       name: 'Pasta',       img: 'P.jpg',  type: 'direct', price: 180 },
  { id: 'brownie',     name: 'Brownie',     img: 'B.jpg',  type: 'direct', price: 140 },
  { id: 'mango-ms',    name: 'Mango Milkshake', img: 'MM.jpg', type: 'direct', price: 160 },
  { id: 'mocktails',   name: 'Mocktails',   img: 'Mocktails.jpg', type: 'sub', category: 'mocktails' },
];

const recItems = [
  { id: 'brownie-ice', name: 'Brownie with ice cream', img: 'BWI.jpg', price: 190, desc: 'Warm brownie with vanilla scoop' },
  { id: 'mix-juice',   name: 'All mix juice', img: 'AMJ.jpg', price: 130, desc: 'Fresh seasonal fruit blend' },
  { id: 'cafe-mocha',  name: 'Cafe Mocha Latte', img: 'https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=300&q=80', price: 175, desc: 'Rich mocha with steamed milk' },
  { id: 'choc-coffee', name: 'Chocolate coffee', img: 'CC1.jpg', price: 165, desc: 'Indulgent chocolate espresso blend' },
];

const subMenuData = {
  'milkshakes': {
    title: 'Milkshakes',
    items: [
      { id:'ms-choc',  name:'Chocolate Milkshake',    desc:'Rich Belgian chocolate blend',        price:160, img:'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=200&q=80' },
      { id:'ms-van',   name:'Vanilla Milkshake',      desc:'Classic creamy vanilla dream',        price:140, img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&q=80' },
      { id:'ms-straw', name:'Strawberry Milkshake',   desc:'Fresh strawberry & cream',            price:155, img:'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=200&q=80' },
      { id:'ms-dc',    name:'Dark Currant Milkshake', desc:'Tangy dark currant swirl',            price:165, img:'https://images.unsplash.com/photo-1625938144755-652e08e359b7?w=200&q=80' },
      { id:'ms-blue',  name:'Blueberry Milkshake',    desc:'Bursting with wild blueberries',      price:170, img:'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=200&q=80' },
      { id:'ms-mango', name:'Mango Milkshake',        desc:'Tropical Alphonso mango thick shake', price:160, img:'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=200&q=80' },
    ]
  },

  'cold-coffee': {
    title: 'Cold Coffee',
    items: [
      { id:'cc-classic', name:'Classic Cold Coffee', desc:'Chilled espresso with milk & ice',     price:130, img:'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=200&q=80' },
      { id:'cc-iced',    name:'Iced Americano',      desc:'Bold espresso over ice',               price:120, img:'https://images.unsplash.com/photo-1517959105821-eaf2591984ca?w=200&q=80' },
      { id:'cc-frappe',  name:'Coffee Frappé',       desc:'Blended frothy cold coffee',           price:155, img:'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=200&q=80' },
      { id:'cc-nitro',   name:'Nitro Cold Brew',     desc:'Silky nitrogen-infused cold brew',     price:175, img:'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=200&q=80' },
      { id:'cc-caramel', name:'Caramel Cold Coffee', desc:'Sweet caramel drizzle over cold brew', price:160, img:'https://images.unsplash.com/photo-1534778101976-62847782c213?w=200&q=80' },
    ]
  },

  'hot-coffee': {
    title: 'Hot Coffee',
    items: [
      { id:'hc-espresso', name:'Espresso',   desc:'Pure single-origin shot',              price: 90, img:'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=200&q=80' },
      { id:'hc-latte',    name:'Cafe Latte', desc:'Espresso with velvety steamed milk',   price:140, img:'https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=200&q=80' },
      { id:'hc-cap',      name:'Cappuccino', desc:'Equal parts espresso, milk & foam',    price:140, img:'https://images.unsplash.com/photo-1534687941688-651ccaafbff8?w=200&q=80' },
      { id:'hc-mocha',    name:'Cafe Mocha', desc:'Chocolate espresso with warm milk',    price:155, img:'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=200&q=80' },
      { id:'hc-flat',     name:'Flat White', desc:'Micro-foam milk over ristretto',       price:150, img:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&q=80' },
      { id:'hc-ameri',    name:'Americano',  desc:'Bold espresso diluted with hot water', price:110, img:'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=200&q=80' },
    ]
  },

  'pizza': {
    title: 'Pizzas',
    items: [
      { id:'pz-cc',    name:'Chicken Cheese Pizza', desc:'Loaded with grilled chicken & cheese', price:299, img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&q=80' },
      { id:'pz-bbq',   name:'BBQ Chicken Pizza',    desc:'Smoky BBQ sauce with chicken',         price:320, img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&q=80' },
      { id:'pz-marg',  name:'Margherita',           desc:'Classic tomato, mozzarella & basil',   price:240, img:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&q=80' },
      { id:'pz-peppy', name:'Pepperoni Pizza',      desc:'Classic pepperoni with mozzarella',    price:310, img:'https://images.unsplash.com/photo-1548369937-47519962c11a?w=200&q=80' },
    ]
  },

  'mocktails': {
    title: 'Mocktails',
    items: [
      { id:'mo-vir',     name:'Virgin Mojito',      desc:'Lime, mint & soda refresher',    price:140, img:'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=200&q=80' },
      { id:'mo-blue',    name:'Blue Lagoon',        desc:'Blue curacao & lemonade blend',  price:155, img:'https://images.unsplash.com/photo-1548345680-f5475ea5df84?w=200&q=80' },
      { id:'mo-passion', name:'Passion Fruit Fizz', desc:'Tropical passion fruit & soda',  price:160, img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80' },
      { id:'mo-water',   name:'Watermelon Cooler',  desc:'Fresh watermelon with mint',     price:130, img:'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=200&q=80' },
      { id:'mo-sunrise', name:'Tropical Sunrise',   desc:'Mango, orange & grenadine',      price:165, img:'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=200&q=80' },
    ]
  }
};

// ── STATE ──
let cart = {}; // { itemId: { id, name, price, img, qty } }
let otpVal = '';
let selectedPayMethod = 'upi';

// Order history (persisted)
let orderHistory = JSON.parse(localStorage.getItem('orderHistory') || '[]');
function saveHistory() {
  localStorage.setItem('orderHistory', JSON.stringify(orderHistory));
}

// ══════════════════════════════════════════════
//  NAVIGATION
// ══════════════════════════════════════════════
function goTo(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (target) target.classList.add('active');

  const nav = document.getElementById('bottomNav');
  const showNav = ['home', 'cart', 'submenu', 'history'].includes(screenId);
  if (nav) nav.className = 'bottom-nav' + (showNav ? ' show' : '');

  updateBadge();
  updateActiveNav(screenId);

  if (screenId === 'cart') renderCart();
  if (screenId === 'payment') renderPayment();
  if (screenId === 'history') renderHistory();
}

function goBack(screenId) {
  goTo(screenId);
}

function updateActiveNav(screenId) {
  const nav = document.getElementById('bottomNav');
  if (!nav) return;
  const items = nav.querySelectorAll('.nav-item');
  items.forEach(i => i.classList.remove('active'));

  // Match by nav label text
  items.forEach(i => {
    const lbl = i.querySelector('.nav-label')?.textContent?.trim().toLowerCase();
    if ((screenId === 'home' && lbl === 'home') ||
        (screenId === 'cart' && lbl === 'cart') ||
        (screenId === 'history' && lbl === 'history')) {
      i.classList.add('active');
    }
  });
}

// Splash auto-navigation
setTimeout(() => goTo('login'), 2400);

// ══════════════════════════════════════════════
//  OTP
// ══════════════════════════════════════════════
function numPress(digit) {
  if (otpVal.length >= 6) return;
  otpVal += digit;
  updateBoxes();

  if (otpVal.length === 6) {
    setTimeout(() => {
      goTo('home');
      renderMenus();
    }, 500);
  }
}

function numDel() {
  otpVal = otpVal.slice(0, -1);
  updateBoxes();
}

function updateBoxes() {
  for (let i = 0; i < 6; i++) {
    const box = document.getElementById('b' + i);
    if (!box) continue;
    box.textContent = i < otpVal.length ? otpVal[i] : '';
    box.classList.toggle('filled', i < otpVal.length);
  }
}

// ══════════════════════════════════════════════
//  HOME MENU
// ══════════════════════════════════════════════
function renderMenus() {
  const mg = document.getElementById('menuGrid');
  if (mg) {
    mg.innerHTML = menuItems.map(item => `
      <div class="menu-item" onclick="menuClick('${item.id}','${item.type}','${item.category || ''}',${item.price || 0},'${escapeQuote(item.name)}','${item.img}')">
        <img class="menu-img" src="${item.img}" alt="${item.name}" loading="lazy">
        <div class="menu-name">${item.name}</div>
      </div>
    `).join('');
  }

  const rg = document.getElementById('recGrid');
  if (rg) {
    rg.innerHTML = recItems.map(item => `
      <div class="rec-item" onclick="addToCartDirect('${item.id}','${escapeQuote(item.name)}',${item.price},'${item.img}')">
        <img class="rec-img" src="${item.img}" alt="${item.name}" loading="lazy">
        <div class="rec-info">
          <div class="rec-name">${item.name}</div>
          <div class="rec-price">₹${item.price} · Tap to add</div>
        </div>
      </div>
    `).join('');
  }
}

function menuClick(id, type, category, price, name, img) {
  if (type === 'sub') openSubmenu(category);
  else addToCartDirect(id, name, price, img);
}

// ══════════════════════════════════════════════
//  SUBMENU
// ══════════════════════════════════════════════
function openSubmenu(category) {
  const data = subMenuData[category];
  if (!data) return;

  const title = document.getElementById('subTitle');
  if (title) title.textContent = data.title;

  const subItems = document.getElementById('subItems');
  if (!subItems) return;

  subItems.innerHTML = data.items.map(item => `
    <div class="sub-item">
      <img class="sub-item-img" src="${item.img}" alt="${item.name}" loading="lazy">
      <div class="sub-item-info">
        <div class="sub-item-name">${item.name}</div>
        <div class="sub-item-desc">${item.desc}</div>
        <div class="sub-item-price">₹${item.price}</div>
      </div>
      <div class="qty-add-control" id="qtyctrl-${item.id}">
        <button class="add-btn" onclick="addFromSub('${item.id}','${escapeQuote(item.name)}',${item.price},'${item.img}')">+ Add</button>
      </div>
    </div>
  `).join('');

  data.items.forEach(item => {
    if (cart[item.id]) updateSubQty(item.id);
  });

  goTo('submenu');
}

function addFromSub(id, name, price, img) {
  addToCart(id, name, price, img);
  updateSubQty(id);
}

function updateSubQty(id) {
  const ctrl = document.getElementById('qtyctrl-' + id);
  if (!ctrl) return;

  const qty = cart[id] ? cart[id].qty : 0;
  if (qty === 0) {
    for (const cat of Object.values(subMenuData)) {
      const item = cat.items.find(i => i.id === id);
      if (item) {
        ctrl.innerHTML = `<button class="add-btn" onclick="addFromSub('${id}','${escapeQuote(item.name)}',${item.price},'${item.img}')">+ Add</button>`;
        break;
      }
    }
  } else {
    const item = (() => {
      for (const cat of Object.values(subMenuData)) {
        const found = cat.items.find(x => x.id === id);
        if (found) return found;
      }
      return null;
    })();

    if (!item) return;

    ctrl.innerHTML = `
      <div class="sub-qty-stepper">
        <button class="qty-btn" onclick="removeSubItem('${id}')">−</button>
        <span class="qty-num">${qty}</span>
        <button class="qty-btn" onclick="addFromSub('${id}','${escapeQuote(item.name)}',${item.price},'${item.img}')">+</button>
      </div>
    `;
  }
}

function removeSubItem(id) {
  removeFromCart(id);
  updateSubQty(id);
}

// ══════════════════════════════════════════════
//  CART LOGIC
// ══════════════════════════════════════════════
function addToCart(id, name, price, img) {
  if (cart[id]) cart[id].qty++;
  else cart[id] = { id, name, price, img, qty: 1 };

  updateBadge();
  showToast(`${name} added to cart`);
}

function addToCartDirect(id, name, price, img) {
  addToCart(id, name, price, img);
}

function removeFromCart(id) {
  if (!cart[id]) return;
  cart[id].qty--;
  if (cart[id].qty <= 0) delete cart[id];
  renderCart();
  updateBadge();
}

function updateBadge() {
  const total = Object.values(cart).reduce((sum, item) => sum + item.qty, 0);

  ['cartBadge', 'cartBadge2'].forEach(badgeId => {
    const el = document.getElementById(badgeId);
    if (el) {
      el.textContent = total;
      el.className = 'cart-badge' + (total > 0 ? ' show' : '');
    }
  });
}

// ══════════════════════════════════════════════
//  CART RENDER
// ══════════════════════════════════════════════
function renderCart() {
  const body = document.getElementById('cartBody');
  if (!body) return;

  const items = Object.values(cart);

  if (items.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <div class="cart-empty-text">Your cart is empty</div>
      </div>`;
    return;
  }

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  body.innerHTML =
    items.map(item => `
      <div class="cart-item-card">
        <img class="cart-item-img" src="${item.img}" alt="${item.name}">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">₹${item.price} each</div>
        </div>
        <div class="qty-control">
          <button class="qty-btn" onclick="removeFromCart('${item.id}')">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="addToCart('${item.id}','${escapeQuote(item.name)}',${item.price},'${item.img}')">+</button>
        </div>
      </div>
    `).join('') +
    `<div class="cart-summary">
      <div class="summary-row"><span>Subtotal</span><span>₹${subtotal}</span></div>
      <div class="summary-row"><span>GST (5%)</span><span>₹${tax}</span></div>
      <div class="summary-row"><span>Delivery</span><span style="color:#6e8569">Free</span></div>
      <div class="summary-row total"><span>Total</span><span>₹${total}</span></div>
    </div>
    <button class="checkout-btn" onclick="goTo('payment')">Proceed to Checkout</button>`;
}

// ══════════════════════════════════════════════
//  PAYMENT RENDER
// ══════════════════════════════════════════════
function renderPayment() {
  const items = Object.values(cart);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  const payBody = document.getElementById('payBody');
  if (!payBody) return;

  payBody.innerHTML = `
    <div class="order-summary-box">
      <div class="order-summary-title">Order Summary</div>
      ${items.map(i => `
        <div class="order-line">
          <span>${i.name} ×${i.qty}</span>
          <span>₹${i.price * i.qty}</span>
        </div>`).join('')}
      <div class="order-line"><span>GST (5%)</span><span>₹${tax}</span></div>
      <div class="order-total-line"><span>Total Payable</span><span>₹${total}</span></div>
    </div>

    <div class="pay-section">Choose Payment Method</div>
    <div class="pay-methods">
      <div class="pay-method selected" onclick="selectPay(this,'upi')">
        <div class="pay-method-icon">📱</div>
        <div>
          <div class="pay-method-label">UPI Payment</div>
          <div class="pay-method-sub">Google Pay, PhonePe, Paytm</div>
        </div>
      </div>
      <div class="pay-method" onclick="selectPay(this,'card')">
        <div class="pay-method-icon">💳</div>
        <div>
          <div class="pay-method-label">Credit / Debit Card</div>
          <div class="pay-method-sub">Visa, Mastercard, Rupay</div>
        </div>
      </div>
      <div class="pay-method" onclick="selectPay(this,'cod')">
        <div class="pay-method-icon">💵</div>
        <div>
          <div class="pay-method-label">Cash on Delivery</div>
          <div class="pay-method-sub">Pay when you receive</div>
        </div>
      </div>
      <div class="pay-method" onclick="selectPay(this,'wallet')">
        <div class="pay-method-icon">👜</div>
        <div>
          <div class="pay-method-label">Wallet</div>
          <div class="pay-method-sub">Paytm, Amazon Pay</div>
        </div>
      </div>
    </div>

    <div class="pay-card-form" id="cardForm">
      <div class="form-group">
        <label class="form-label">Card Number</label>
        <input class="form-input" type="text" placeholder="1234 5678 9012 3456"
          maxlength="19" oninput="formatCard(this)">
      </div>
      <div class="form-group">
        <label class="form-label">Cardholder Name</label>
        <input class="form-input" type="text" placeholder="Name on card">
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Expiry</label>
          <input class="form-input" type="text" placeholder="MM / YY" maxlength="7">
        </div>
        <div class="form-group">
          <label class="form-label">CVV</label>
          <input class="form-input" type="password" placeholder="•••" maxlength="3">
        </div>
      </div>
    </div>

    <button class="pay-btn" onclick="placeOrder(${total})">Pay ₹${total}</button>
  `;
}

function selectPay(el, method) {
  document.querySelectorAll('.pay-method').forEach(m => m.classList.remove('selected'));
  el.classList.add('selected');
  selectedPayMethod = method;

  const cf = document.getElementById('cardForm');
  if (cf) cf.classList.toggle('show', method === 'card');
}

function formatCard(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 16);
  input.value = v.replace(/(.{4})/g, '$1 ').trim();
}

// ══════════════════════════════════════════════
//  ORDER + HISTORY
// ══════════════════════════════════════════════
function placeOrder(total) {
  const orderId = '#CL-' + Math.floor(1000 + Math.random() * 9000);
  document.getElementById('orderId').textContent = orderId;

  const itemsSnapshot = Object.values(cart).map(i => ({
    id: i.id, name: i.name, price: i.price, qty: i.qty
  }));

  orderHistory.unshift({
    orderId,
    date: new Date().toLocaleString(),
    total,
    items: itemsSnapshot
  });
  saveHistory();

  cart = {};
  updateBadge();

  goTo('success');
  const nav = document.getElementById('bottomNav');
  if (nav) nav.className = 'bottom-nav';
}

function renderHistory() {
  const body = document.getElementById('historyBody');
  if (!body) return;

  if (orderHistory.length === 0) {
    body.innerHTML = `
      <div class="history-empty">
        <div class="history-empty-icon">🧾</div>
        <div class="history-empty-text">No orders yet</div>
      </div>
    `;
    return;
  }

  body.innerHTML = orderHistory.map(order => `
    <div class="history-card">
      <div class="history-top">
        <div class="history-order-id">${order.orderId}</div>
        <div class="history-date">${order.date}</div>
      </div>

      ${order.items.map(i => `
        <div class="history-line">
          <span>${i.name} ×${i.qty}</span>
          <span>₹${i.price * i.qty}</span>
        </div>
      `).join('')}

      <div class="history-total">Total: ₹${order.total}</div>
    </div>
  `).join('');
}

// Reset and go home (history stays)
function resetAndGoHome() {
  cart = {};
  otpVal = '';
  updateBadge();
  goTo('home');
  const nav = document.getElementById('bottomNav');
  if (nav) nav.className = 'bottom-nav show';
}

// ══════════════════════════════════════════════
//  TOAST
// ══════════════════════════════════════════════
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
}

// Small helper: escape single quotes for inline onclick strings
function escapeQuote(str) {
  return String(str).replace(/'/g, "\\'");
}