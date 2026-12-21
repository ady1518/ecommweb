(function () {
  'use strict';
  const key = 'ecommweb-demo-cart-v1';
  const core = window.DemoCart;
  const notice = document.querySelector('[data-notice]');
  function announce(message) { if (notice) notice.textContent = message; }
  let cart = Object.create(null);
  try { cart = core.normalize(JSON.parse(localStorage.getItem(key) || '{}')); }
  catch { announce('Browser storage is unavailable or invalid. Your cart may not persist.'); }
  function count() {
    document.querySelectorAll('[data-count]').forEach(el => {
      el.textContent = Object.values(cart).reduce((sum, n) => sum + n, 0);
    });
  }
  function save(message) {
    try { localStorage.setItem(key, JSON.stringify(cart)); announce(message); }
    catch { announce('Unable to save the cart in browser storage.'); }
    count();
  }
  count();
  document.querySelectorAll('[data-add]').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.add;
      const old = cart[id] || 0;
      cart = core.change(cart, id, 1);
      save(cart[id] === old ? 'Quantity limit reached.' : 'Added to cart.');
    });
  });
  const container = document.querySelector('#cart-lines');
  if (!container) return;
  const clear = document.querySelector('#clear-cart');
  const total = document.querySelector('#cart-total');
  const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
  function button(label, aria, callback) {
    const el = document.createElement('button'); el.type = 'button'; el.textContent = label;
    el.setAttribute('aria-label', aria); el.addEventListener('click', callback); return el;
  }
  fetch('/api/products').then(response => {
    if (!response.ok) throw new Error('Catalogue unavailable');
    return response.json();
  }).then(({ products }) => {
    function render(focus) {
      const summary = core.summarize(cart, products);
      container.replaceChildren();
      if (!summary.lines.length) container.textContent = 'Your cart is empty.';
      for (const { product, quantity, subtotal } of summary.lines) {
        const line = document.createElement('article'); line.className = 'cart-line';
        const name = document.createElement('h2'); name.textContent = product.name;
        const qty = document.createElement('span'); qty.textContent = String(quantity);
        const price = document.createElement('strong'); price.textContent = money(subtotal);
        const minus = button('−', 'Decrease ' + product.name, () => update(product.id, -1, 'minus'));
        minus.dataset.focusKey = product.id + ':minus';
        const plus = button('+', 'Increase ' + product.name, () => update(product.id, 1, 'plus'));
        plus.dataset.focusKey = product.id + ':plus';
        plus.disabled = quantity >= 99;
        line.append(name, minus, qty, plus, price); container.append(line);
      }
      total.textContent = money(summary.total);
      clear.disabled = !summary.lines.length;
      if (focus) {
        const target = [...container.querySelectorAll('button')].find(el => el.dataset.focusKey === focus && !el.disabled);
        (target || container.querySelector('button:not([disabled])') || (clear.disabled ? document.querySelector('a[href="/shop"]') : clear))?.focus();
      }
    }
    function update(id, delta, action) {
      cart = core.change(cart, id, delta); save('Cart updated.'); render(id + ':' + action);
    }
    clear.addEventListener('click', () => { cart = Object.create(null); save('Cart cleared.'); render(); document.querySelector('a[href="/shop"]').focus(); });
    render();
  }).catch(() => { container.textContent = 'Unable to load the catalogue. Refresh to retry.'; });
})();
