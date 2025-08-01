const express = require('express');
const bodyParser = require('body-parser');
const winston = require('winston');

const app = express();
app.use(bodyParser.json());

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [new winston.transports.Console()]
});

const PRODUCTS = [
  { id: 1, name: 'Laptop', category: 'electronics', description: 'Gaming Laptop', price: 1200000, inStock: true },
  { id: 2, name: 'Shoes', category: 'footwear', description: 'Running Shoes', price: 10000, inStock: true },
  { id: 3, name: 'Watch', category: 'accessories', description: 'Smart Watch', price: 25000, inStock: false }
];

app.get('/products', (req, res) => {
  const { name, category } = req.query;
  const filtered = PRODUCTS.filter(p =>
    (!name || p.name.includes(name)) &&
    (!category || p.category === category) &&
    p.inStock
  );
  logger.info('Product search performed');
  res.json(filtered);
});

app.listen(3002, () => logger.info('Product Service running on 3002'));

