const express = require('express');
const bodyParser = require('body-parser');
const winston = require('winston');
const rateLimit = require('express-rate-limit');

const app = express();
app.use(bodyParser.json());

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [new winston.transports.Console()]
});

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use(limiter);

const USERS = [
  { id: 1, username: 'somesh', password: 'asdf' },
  { id: 2, username: 'singh', password: 'asdf' }
];

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = USERS.find(u => u.username === username && u.password === password);
  if (user) {
    logger.info(req.body);
    logger.info(`Login successful for user ${username}`);
    return res.json({ success: true, userId: user.id });
  }
  logger.warn(`Failed login attempt for username ${username}`);
  res.status(401).json({ success: false, message: 'Invalid credentials' });
});

app.listen(3001, () => logger.info('Auth Service running on 3001'));
