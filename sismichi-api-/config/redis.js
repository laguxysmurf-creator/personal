const { createClient } = require('redis');

const redis = createClient({
  socket: {
    host: process.env.REDIS_HOST || 'localhost',
    port: Number(process.env.REDIS_PORT) || 6379
  }
});

redis.on('error', (err) => console.error('Error de Redis:', err.message));

async function conectarRedis() {
  await redis.connect();
  console.log('Redis conectado');
}

module.exports = { redis, conectarRedis };