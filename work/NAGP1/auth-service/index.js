const express = require('express');
const bodyParser = require('body-parser');
const app = express();
app.use(bodyParser.json());

const USERS = [
  { id: 1, username: 'john', password: '1234' },
  { id: 2, username: 'jane', password: 'abcd' }
];

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = USERS.find(u => u.username === username && u.password === password);
  if (user) return res.json({ success: true, userId: user.id });
  res.status(401).json({ success: false, message: 'Invalid credentials' });
});

app.listen(3001, () => console.log('Auth Service running on 3001'));
