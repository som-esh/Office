const express = require('express');
const bodyParser = require('body-parser');
const winston = require('winston');
const { Eureka } = require('eureka-js-client');

const app = express();
app.use(bodyParser.json());

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.simple(),
  transports: [new winston.transports.Console()]
});

app.post('/notify', (req, res) => {
  const { message } = req.body;
  logger.info(`NOTIFICATION: ${message}`);
  res.json({ success: true });
});

app.listen(3005, () => logger.info('Notification Service running on 3005'));


