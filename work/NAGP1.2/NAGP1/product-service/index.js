const express = require('express');
const winston = require('winston');
const rateLimit = require('express-rate-limit');
const consul = require('consul');
const winston = require('winston');

const app = express();
const PORT = 3002;

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [new winston.transports.Console()]
});

// Mock products
const PRODUCTS = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 999, stock: 10 },
  { id: 2, name: 'Shirt', category: 'Fashion', price: 49, stock: 50 }
];

// Rate limiting
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

app.get('/products', (req, res) => {
  const { search, category } = req.query;
  let results = PRODUCTS.filter(p => p.stock > 0);

  if (search) results = results.filter(p => p.name.includes(search));
  if (category) results = results.filter(p => p.category === category);

  // Pagination
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const startIndex = (page - 1) * limit;
  logger.info('Product search performed');
  res.json({
    data: results.slice(startIndex, startIndex + limit),
    page,
    total: results.length
  });
});

// Consul registration similar to auth service
// ...

app.listen(PORT, () => console.log(`Product service running on ${PORT}`));