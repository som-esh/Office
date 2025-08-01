const express = require('express');
const axios = require('axios');
const winston = require('winston');
const CircuitBreaker = require('opossum');

const app = express();
app.use(express.json());

const logger = winston.createLogger({
  transports: [new winston.transports.Console()]
});

const fetchCart = userId => axios.get(`http://cart-service:3003/cart/${userId}`);
const fetchProduct = id => axios.get(`http://product-service:3002/products/${id}`);
const notify = (payload) => axios.post('http://notification-service:3005/notify', payload);

const breakerOptions = { timeout: 3000, errorThresholdPercentage: 50, resetTimeout: 5000 };
const cartBreaker = new CircuitBreaker(fetchCart, breakerOptions);
const productBreaker = new CircuitBreaker(fetchProduct, breakerOptions);

app.post('/order', async (req, res) => {
  try {
    const { userId } = req.body;
    const cartRes = await cartBreaker.fire(userId);
    const cartItems = cartRes.data;

    const productDetails = await Promise.all(cartItems.map(id => productBreaker.fire(id)));

    const outOfStock = productDetails.find(r => r.data.stock <= 0);
    if (outOfStock) {
      logger.warn('Order cancelled: product out of stock');
      await notify({ userId, message: 'Order cancelled: Product out of stock' });
      return res.status(400).json({ status: 'cancelled', reason: 'out of stock' });
    }

    const paymentSuccess = Math.random() > 0.3;
    if (!paymentSuccess) {
      logger.warn('Order cancelled: payment failure');
      await notify({ userId, message: 'Order cancelled: Payment failure' });
      return res.status(400).json({ status: 'cancelled', reason: 'payment failed' });
    }

    logger.info(`Order confirmed for user ${userId}`);
    await notify({ userId, message: 'Order confirmed successfully' });
    return res.json({ status: 'confirmed' });
  } catch (err) {
    logger.error('Order error', err);
    return res.status(500).json({ error: 'Internal Server Error', details: err.message });
  }
});

app.listen(3004, () => logger.info('Order Service running on 3004'));
