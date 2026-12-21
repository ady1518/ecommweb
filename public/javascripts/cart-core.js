(function (root, create) {
  const api = create();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.DemoCart = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const validId = id => typeof id === 'string' && /^[a-z0-9][a-z0-9-]{0,63}$/.test(id);
  function normalize(input) {
    const cart = Object.create(null);
    if (!input || typeof input !== 'object' || Array.isArray(input)) return cart;
    for (const [id, quantity] of Object.entries(input).slice(0, 100)) {
      if (validId(id) && Number.isInteger(quantity) && quantity > 0) cart[id] = Math.min(quantity, 99);
    }
    return cart;
  }
  function change(input, id, delta) {
    const cart = normalize(input);
    if (!validId(id) || !Number.isInteger(delta)) return cart;
    if (!Object.hasOwn(cart, id) && Object.keys(cart).length >= 100) return cart;
    const quantity = Math.max(0, Math.min(99, (cart[id] || 0) + delta));
    if (quantity === 0) delete cart[id]; else cart[id] = quantity;
    return cart;
  }
  function summarize(input, products) {
    const lookup = new Map(products.map(product => [product.id, product]));
    const lines = Object.entries(normalize(input)).filter(([id]) => lookup.has(id)).map(([id, quantity]) => {
      const product = lookup.get(id);
      return { product, quantity, subtotal: product.price * quantity };
    });
    return { lines, total: lines.reduce((sum, line) => sum + line.subtotal, 0) };
  }
  return { normalize, change, summarize };
});
