const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const jwt = require('jsonwebtoken');
const consul = require('consul');

const app = express();
const PORT = 3000;
const JWT_SECRET = 'ecom-secret';

// Authentication middleware
app.use('/api/*', (req, res, next) => {
  if (req.path.includes('/login')) return next();

  const token = req.headers.authorization?.split(' ')[1];
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (e) {
    res.status(401).json({ error: 'Unauthorized' });
  }
});

// Service discovery middleware
app.use('/api/*', async (req, res, next) => {
  const serviceName = req.originalUrl.split('/')[2];
  const instances = await consul.catalog.service.nodes(serviceName);
  const instance = instances[Math.floor(Math.random() * instances.length)];
  req.serviceUrl = `http://${instance.ServiceAddress}:${instance.ServicePort}`;
  next();
});

// Proxy configuration
app.use('/api/:service', createProxyMiddleware({
  target: '', // Dynamic target
  router: req => req.serviceUrl,
  pathRewrite: { [`^/api/${req.params.service}`]: '' },
  changeOrigin: true
}));

app.listen(PORT, () => console.log(`API Gateway running on ${PORT}`));