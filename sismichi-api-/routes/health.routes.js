const express = require('express');
const mongoose = require('mongoose');
const { redis } = require('../config/redis');

const router = express.Router();

router.get('/', (req, res) => {
  const mongoOk = mongoose.connection.readyState === 1;
  const redisOk = redis.isReady;

  res.status(mongoOk && redisOk ? 200 : 503).json({
    api: 'ok',
    mongodb: mongoOk ? 'ok' : 'error',
    redis: redisOk ? 'ok' : 'error'
  });
});

module.exports = router;    