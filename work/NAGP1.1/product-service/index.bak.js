const express = require('express');
const winston = require('winston');
const app = express();

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.simple(),
  transports: [new winston.transports.Console()]
});

const PRODUCTS = [
  { id: 1, name: 'Phone', description: 'Smartphone', category: 'electronics', price: 299.99, stock: 5 },
  { id: 2, name: 'T-shirt', description: 'Cotton T-shirt', category: 'clothing', price: 19.99, stock: 10 },
];

app.get('/products', (req, res) => {
  const { name, category, sort, order = 'asc', page = 1, limit = 10 } = req.query;
  let filtered = PRODUCTS.filter(p => (!name || p.name.includes(name)) && (!category || p.category === category) && p.stock > 0);

  if (sort) {
    filtered.sort((a, b) => {
      const result = a[sort] > b[sort] ? 1 : -1;
      return order === 'desc' ? -result : result;
    });
  }

  const start = (page - 1) * limit;
  const paginated = filtered.slice(start, start + Number(limit));

  res.json({ page: Number(page), total: filtered.length, results: paginated });
});

app.get('/products/:id', (req, res) => {
  const product = PRODUCTS.find(p => p.id == req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found', code: 404 });
  res.json(product);
});

app.listen(3002, () => logger.info('Product Service running on 3002'));
