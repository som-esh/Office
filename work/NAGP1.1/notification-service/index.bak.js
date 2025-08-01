const express = require('express');
const winston = require('winston');

const app = express();
app.use(express.json());

const logger = winston.createLogger({
  transports: [new winston.transports.Console()]
});

app.post('/notify', (req, res) => {
  const { userId, message } = req.body;
  logger.info(`Notification to user ${userId}: ${message}`);
  res.json({ success: true });
});

app.listen(3005, () => logger.info('Notification Service running on 3005'));
