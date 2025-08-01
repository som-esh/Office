const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

app.use('/auth', createProxyMiddleware({ target: 'http://auth-service:3001', changeOrigin: true, pathRewrite: { '^/auth': '' } }));
app.use('/products', createProxyMiddleware({ target: 'http://product-service:3002', changeOrigin: true }));
app.use('/cart', createProxyMiddleware({ target: 'http://cart-service:3003', changeOrigin: true }));
app.use('/order', createProxyMiddleware({ target: 'http://order-service:3004', changeOrigin: true }));

app.listen(3000, () => console.log('API Gateway running on 3000'));
