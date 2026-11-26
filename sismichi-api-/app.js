require('dotenv').config();
const sensorRoutes = require('./routes/sensor.routes');
const express = require('express');
const conectarMongo = require('./config/db');
const { conectarRedis } = require('./config/redis');
const healthRoutes = require('./routes/health.routes');
const platoRoutes = require('./routes/plato.routes');
const manejarErrores = require('./middlewares/errores');
const alertaRoutes = require('./routes/alerta.routes');
const empleadoRoutes = require('./routes/empleado.routes');
const reposicionRoutes = require('./routes/reposicion.routes');

const app = express();
app.use(express.json());

app.use('/reposiciones', reposicionRoutes);
app.use('/health', healthRoutes);
app.use('/platos', platoRoutes);
app.use('/sensores', sensorRoutes);
app.use('/alertas', alertaRoutes);
app.use('/empleados', empleadoRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});
app.use(manejarErrores);

const PORT = process.env.PORT || 3000;

async function iniciar() {
  try {
    await conectarMongo();
    await conectarRedis();
    app.listen(PORT, () => console.log(`API escuchando en http://localhost:${PORT}`));
  } catch (error) {
    console.error('Error al iniciar:', error.message);
    process.exit(1);
  }
}

iniciar();