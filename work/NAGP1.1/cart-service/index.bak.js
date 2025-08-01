const express = require('express');
const winston = require('winston');
const app = express();
app.use(express.json());

const logger = winston.createLogger({
  transports: [new winston.transports.Console()]
});

const CARTS = {};

app.post('/cart/add', (req, res) => {
  const { userId, productId } = req.body;
  if (!CARTS[userId]) CARTS[userId] = [];
  CARTS[userId].push(productId);
  logger.info(`User ${userId} added product ${productId} to cart`);
  res.json({ success: true });
});

app.get('/cart/:userId', (req, res) => {
  const items = CARTS[req.params.userId] || [];
  res.json(items);
});

app.listen(3003, () => logger.info('Cart Service running on 3003'));
