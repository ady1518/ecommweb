const { test } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../app');

test('demo pages and form handling work without a database', async t => {
  const old = process.env.MONGODB_URI;
  delete process.env.MONGODB_URI;
  const server = app.listen(0, '127.0.0.1');
  t.after(async () => {
    if (old !== undefined) process.env.MONGODB_URI = old;
    await new Promise(resolve => server.close(resolve));
  });
  await new Promise((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });
  const base = 'http://127.0.0.1:' + server.address().port;
  for (const path of ['/', '/shop', '/cart', '/contact', '/login', '/address', '/paymentt']) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    await response.text();
  }
  const catalogue = await fetch(base + '/api/products?category=home&sort=price-asc');
  assert.equal(catalogue.status, 200);
  const data = await catalogue.json();
  assert.equal(data.currency, 'INR');
  assert.equal(data.products.length, 2);
  assert.ok(data.products[0].price <= data.products[1].price);
  const filtered = await fetch(base + '/shop?q=Canvas');
  assert.match(await filtered.text(), /Canvas Tote/);
  assert.equal((await fetch(base + '/shop2', { redirect: 'manual' })).status, 302);
  const request = body => fetch(base + '/users/add', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body), redirect: 'manual'
  });
  const valid = { username: 'Demo', email: 'demo@example.test', content: 'Hello' };
  assert.equal((await request(valid)).status, 303);
  assert.equal((await request({ ...valid, number: 'test' })).status, 400);
  assert.equal((await fetch(base + '/nonexistent-demo-page')).status, 404);
});
