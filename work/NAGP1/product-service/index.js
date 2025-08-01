const express = require('express');
const app = express();
const PRODUCTS = [
  { id: 1, name: 'Phone', description: 'Smartphone', category: 'electronics', price: 299.99, stock: 5 },
  { id: 2, name: 'T-shirt', description: 'Cotton T-shirt', category: 'clothing', price: 19.99, stock: 10 },
];

app.get('/products', (req, res) => {
  const { name, category } = req.query;
  const filtered = PRODUCTS.filter(p => (!name || p.name.includes(name)) && (!category || p.category === category) && p.stock > 0);
  res.json(filtered);
});

app.get('/products/:id', (req, res) => {
  const product = PRODUCTS.find(p => p.id == req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

app.listen(3002, () => console.log('Product Service running on 3002'));
