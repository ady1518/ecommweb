const { test } = require('node:test');
const assert = require('node:assert/strict');
const { listProducts } = require('../lib/catalog');
const cart = require('../public/javascripts/cart-core');

test('products can be searched, filtered and sorted', () => {
  assert.deepEqual(listProducts({ q: 'tote' }).map(p => p.id), ['canvas-bag']);
  assert.ok(listProducts({ category: 'home' }).every(p => p.category === 'home'));
  const prices = listProducts({ sort: 'price-asc' }).map(p => p.price);
  assert.deepEqual(prices, [...prices].sort((a,b) => a-b));
  assert.equal(listProducts({ q: 'no such product' }).length, 0);
  assert.equal(listProducts({ q: ['invalid'] }).length, 8);
});

test('cart supports quantities, removal and caps', () => {
  let items = cart.change({}, 'canvas-bag', 2);
  assert.equal(items['canvas-bag'], 2);
  items = cart.change(items, 'canvas-bag', 100);
  assert.equal(items['canvas-bag'], 99);
  items = cart.change(items, 'canvas-bag', -99);
  assert.equal(Object.keys(items).length, 0);
});

test('totals use catalogue prices and ignore unknown items', () => {
  const result = cart.summarize({ 'canvas-bag': 2, 'unknown': 10 }, listProducts());
  assert.equal(result.total, 798);
  assert.equal(result.lines.length, 1);
});

test('malformed cart data and quantities are rejected', () => {
  const input = JSON.parse('{"canvas-bag":2,"constructor":-1,"bad id":1,"notebook":1.5,"hoodie":"5"}');
  assert.deepEqual(Object.entries(cart.normalize(input)), [['canvas-bag', 2]]);
});
