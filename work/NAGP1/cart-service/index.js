const express = require('express');
const app = express();
app.use(express.json());
const CARTS = {};

app.post('/cart/add', (req, res) => {
  const { userId, productId } = req.body;
  if (!CARTS[userId]) CARTS[userId] = [];
  CARTS[userId].push(productId);
  res.json({ success: true });
});

app.get('/cart/:userId', (req, res) => {
  const items = CARTS[req.params.userId] || [];
  res.json(items);
});

app.listen(3003, () => console.log('Cart Service running on 3003'));
