const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

app.post('/order', async (req, res) => {
  const { userId } = req.body;
  const cartRes = await axios.get(`http://cart-service:3003/cart/${userId}`);
  const cartItems = cartRes.data;

  const productDetails = await Promise.all(cartItems.map(id => axios.get(`http://product-service:3002/products/${id}`)));

  const outOfStock = productDetails.find(r => r.data.stock <= 0);
  if (outOfStock) {
    console.log('Order cancelled due to out of stock');
    return res.json({ status: 'cancelled' });
  }

  const paymentSuccess = Math.random() > 0.3;
  if (!paymentSuccess) {
    console.log('Order cancelled due to payment failure');
    return res.json({ status: 'cancelled' });
  }

  console.log(`Order confirmed for user ${userId}`);
  return res.json({ status: 'confirmed' });
});

app.listen(3004, () => console.log('Order Service running on 3004'));
