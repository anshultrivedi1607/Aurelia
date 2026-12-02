'use strict';

// CART STATE
const CART_KEY = 'restaurant_cart';
const DISCOUNT_CODES = {
  'WELCOME20': 0.20,
  'GOLD15':    0.15,
  'DINE10':    0.10,
  'TASTE20':   0.20,
};

let cart = loadCart();
let appliedDiscount = 0;

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function addToCart(item) {
  const existing = cart.find(c => c.id === item.id && c.variant === item.variant);
  if (existing) {
    existing.qty += item.qty || 1;
  } else {
    cart.push({ ...item, qty: item.qty || 1 });
  }
  saveCart();
  renderCart();
  updateCartBadge();
  showCartAnimation(item.name);
  window.showToast?.(`${item.name} added to order`, 'success');
}

function removeFromCart(id, variant) {
  cart = cart.filter(c => !(c.id === id && c.variant === variant));
  saveCart();
  renderCart();
  updateCartBadge();
}

function updateQty(id, variant, qty) {
  if (qty <= 0) {
    removeFromCart(id, variant);
    return;
  }
  const item = cart.find(c => c.id === id && c.variant === variant);
  if (item) {
    item.qty = qty;
    saveCart();
    renderCart();
    updateCartBadge();
  }
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
  updateCartBadge();
}

window.addToCart = addToCart;
window.clearCart = clearCart;
window.getCart = () => cart;
window.getCartTotal = getCartTotal;
window.getCartCount = getCartCount;

// CART BADGE
function updateCartBadge() {
  const count = getCartCount();
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

// CART ANIMATION
function showCartAnimation(name) {
  const btn = document.querySelector('.nav-cart-btn');
  if (!btn) return;
  btn.style.transform = 'scale(1.25)';
  btn.style.boxShadow = '0 0 0 6px rgba(200,169,106,0.20)';
  setTimeout(() => {
    btn.style.transform = '';
    btn.style.boxShadow = '';
  }, 400);
}

// CART DRAWER
const cartOverlay  = document.querySelector('.cart-overlay');
const cartDrawer   = document.querySelector('.cart-drawer');
const cartItemsEl  = document.querySelector('.cart-items');
const cartEmptyEl  = document.querySelector('.cart-empty');
const cartCloseBtn = document.querySelector('.cart-close');
const cartCouponInput = document.querySelector('.cart-coupon input');
const cartCouponBtn = document.querySelector('.cart-coupon .btn');

function openCart() {
  cartOverlay?.classList.add('open');
  cartDrawer?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartOverlay?.classList.remove('open');
  cartDrawer?.classList.remove('open');
  document.body.style.overflow = '';
}

window.openCart = openCart;

cartOverlay?.addEventListener('click', closeCart);
cartCloseBtn?.addEventListener('click', closeCart);

document.querySelectorAll('.nav-cart-btn').forEach(btn => {
  btn.addEventListener('click', openCart);
});

// Coupon
if (cartCouponBtn) {
  cartCouponBtn.addEventListener('click', () => {
    const code = cartCouponInput?.value.trim().toUpperCase();
    if (DISCOUNT_CODES[code]) {
      appliedDiscount = DISCOUNT_CODES[code];
      window.showToast?.(`${Math.round(appliedDiscount * 100)}% discount applied (${code})`, 'success');
      renderCart();
    } else {
      window.showToast?.('Invalid coupon code', 'error');
      cartCouponInput.style.animation = 'shake 0.4s ease';
      setTimeout(() => (cartCouponInput.style.animation = ''), 400);
    }
  });
}

// RENDER CART
function renderCart() {
  if (!cartItemsEl) return;

  const subtotal = getCartTotal();
  const discount = subtotal * appliedDiscount;
  const delivery = subtotal > 0 ? (subtotal >= 50 ? 0 : 4.99) : 0;
  const tax = (subtotal - discount) * 0.08;
  const total = subtotal - discount + delivery + tax;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '';
    if (cartEmptyEl) cartEmptyEl.style.display = 'flex';
    updateTotals(0, 0, 0, 0);
    return;
  }

  if (cartEmptyEl) cartEmptyEl.style.display = 'none';

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item" role="listitem">
      <img class="cart-item-img" src="${item.image}" alt="${item.name}" loading="lazy">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        ${item.variant ? `<div class="cart-item-variant">${item.variant}</div>` : ''}
        <div class="cart-item-controls">
          <button class="qty-btn" aria-label="Decrease quantity"
            onclick="updateQty('${item.id}', '${item.variant || ''}', ${item.qty - 1})">−</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn" aria-label="Increase quantity"
            onclick="updateQty('${item.id}', '${item.variant || ''}', ${item.qty + 1})">+</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;justify-content:space-between;gap:8px">
        <button class="cart-item-remove" aria-label="Remove item"
          onclick="removeFromCart('${item.id}', '${item.variant || ''}')">✕</button>
        <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
      </div>
    </div>
  `).join('');

  updateTotals(subtotal, discount, delivery, tax);
}

function updateTotals(subtotal, discount, delivery, tax) {
  const total = subtotal - discount + delivery + tax;
  const rows = {
    '.total-subtotal': `$${subtotal.toFixed(2)}`,
    '.total-discount': discount > 0 ? `-$${discount.toFixed(2)}` : '—',
    '.total-delivery': delivery === 0 && subtotal > 0 ? 'Complimentary' : delivery > 0 ? `$${delivery.toFixed(2)}` : '—',
    '.total-tax':      tax > 0 ? `$${tax.toFixed(2)}` : '—',
    '.total-grand':    `$${total.toFixed(2)}`,
  };

  Object.entries(rows).forEach(([sel, val]) => {
    const el = document.querySelector(sel);
    if (el) el.textContent = val;
  });
}

// CHECKOUT BUTTON
document.querySelector('.cart-checkout-btn')?.addEventListener('click', (e) => {
  e.preventDefault();
  if (cart.length === 0) {
    window.showToast?.('Your cart is empty', 'error');
    return;
  }
  const subtotal = getCartTotal();
  const discount = subtotal * appliedDiscount;
  const delivery = subtotal >= 50 ? 0 : 4.99;
  const tax = (subtotal - discount) * 0.08;
  const total = subtotal - discount + delivery + tax;
  const orderId = 'AUR-' + String(Math.floor(1000 + Math.random() * 9000));

  try {
    const orders = JSON.parse(localStorage.getItem('aurelia_orders')) || [];
    orders.push({ id: orderId, items: [...cart], total: Number(total.toFixed(2)), placedAt: new Date().toISOString() });
    localStorage.setItem('aurelia_orders', JSON.stringify(orders));
  } catch { /* ignore storage errors */ }

  appliedDiscount = 0;
  if (cartCouponInput) cartCouponInput.value = '';
  clearCart();
  closeCart();
  window.showToast?.(`Order ${orderId} confirmed ($${total.toFixed(2)}) — thank you for dining with Aurelia`, 'success', 5000);
});

// INIT
renderCart();
updateCartBadge();
