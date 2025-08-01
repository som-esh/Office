const express = require('express');
const axios = require('axios');
const Opossum = require('opossum');
const winston = require('winston');

const app = express();
const PORT = 3004;

// Circuit Breaker for payment service
const paymentCircuit = new Opossum(async () => {
  // Mock payment service call
  if (Math.random() > 0.2) return 'success';
  throw new Error('Payment failed');
}, { timeout: 1000, errorThresholdPercentage: 50 });

app.post('/orders', async (req, res) => {
  try {
    // 1. Inventory check
    const inventoryResponse = await axios.get(`http://product-service:3002/products/${req.body.productId}`);
    if (inventoryResponse.data.stock < req.body.quantity) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }

    // 2. Payment processing
    const paymentResult = await paymentCircuit.fire();
    
    // 3. Create order
    const order = {
      id: Date.now(),
      userId: req.user.userId,
      status: paymentResult === 'success' ? 'confirmed' : 'cancelled',
      items: req.body.items
    };

    // 4. Notify
    await axios.post('http://notification-service:3005/notifications', {
      type: order.status === 'confirmed' ? 'ORDER_CONFIRMED' : 'ORDER_CANCELLED',
      data: order
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: 'Order processing failed' });
  }
});

// ... Consul registration
app.listen(PORT, () => console.log(`Order service running on ${PORT}`));