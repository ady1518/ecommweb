'use strict';

const products = Object.freeze([
  { id: 'canvas-bag', name: 'Canvas Tote', category: 'accessories', price: 399, description: 'A reusable everyday carry bag.' },
  { id: 'desk-lamp', name: 'Desk Lamp', category: 'home', price: 1299, description: 'An adjustable lamp for your workspace.' },
  { id: 'cotton-tee', name: 'Cotton T-shirt', category: 'clothing', price: 599, description: 'A simple everyday cotton tee.' },
  { id: 'notebook', name: 'Ruled Notebook', category: 'stationery', price: 199, description: 'A notebook for sketches and notes.' },
  { id: 'steel-bottle', name: 'Steel Bottle', category: 'home', price: 799, description: 'A reusable water bottle.' },
  { id: 'zip-pouch', name: 'Zip Pouch', category: 'accessories', price: 249, description: 'Organize small everyday essentials.' },
  { id: 'hoodie', name: 'Classic Hoodie', category: 'clothing', price: 1499, description: 'A comfortable casual layer.' },
  { id: 'desk-planner', name: 'Weekly Planner', category: 'stationery', price: 299, description: 'Organize tasks and weekly goals.' }
].map(Object.freeze));

const categories = Object.freeze([...new Set(products.map(p => p.category))].sort());

function filters(query = {}) {
  const q = typeof query.q === 'string' ? query.q.trim().slice(0, 100) : '';
  const category = categories.includes(query.category) ? query.category : '';
  const sort = ['price-asc', 'price-desc', 'name'].includes(query.sort) ? query.sort : 'name';
  return { q, category, sort };
}

function listProducts(query = {}) {
  const { q, category, sort } = filters(query);
  const term = q.toLowerCase();
  return products.filter(p =>
    (!category || p.category === category) &&
    (!term || (p.name + ' ' + p.description).toLowerCase().includes(term))
  ).sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price || a.name.localeCompare(b.name);
    if (sort === 'price-desc') return b.price - a.price || a.name.localeCompare(b.name);
    return a.name.localeCompare(b.name);
  });
}

module.exports = { categories, filters, listProducts };
