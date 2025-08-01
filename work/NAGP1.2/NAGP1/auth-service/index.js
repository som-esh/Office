const express = require('express');
const jwt = require('jsonwebtoken');
const winston = require('winston');
const consul = require('consul');

const app = express();
const PORT = 3001;
const JWT_SECRET = 'ecom-secret';

// Mock users
const USERS = [
  { id: 1, username: 'user1', password: 'pass1' },
  { id: 2, username: 'user2', password: 'pass2' }
];

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = USERS.find(u => u.username === username && u.password === password);

  if (user) {
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });
    return res.json({ token });
  }
  res.status(401).json({ error: 'Invalid credentials' });
});

// Consul registration
const consulClient = consul({ host: 'consul-server', port: 8500 });
consulClient.agent.service.register({
  name: 'auth-service',
  address: 'auth-service',
  port: PORT,
  check: {
    http: `http://auth-service:${PORT}/health`,
    interval: '10s'
  }
});

app.listen(PORT, () => console.log(`Auth service running on ${PORT}`));