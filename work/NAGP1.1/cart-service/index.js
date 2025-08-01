const express = require('express');
const bodyParser = require('body-parser');
const winston = require('winston');
const { Eureka } = require('eureka-js-client');

const app = express();
app.use(bodyParser.json());

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [new winston.transports.Console()]
});

let cart = [];

app.post('/cart', (req, res) => {
  cart.push(req.body);
  logger.info(`Product ${req.body.productId} added to cart`);
  res.json({ success: true });
});

app.get('/cart', (req, res) => {
  res.json(cart);
});

app.listen(3003, () => logger.info('Cart Service running on 3003'));

