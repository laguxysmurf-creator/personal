const Alerta = require('../models/alerta.model');
const { redis } = require('../config/redis');

const TTL = 60; // segundos

async function invalidarCache() {
  const claves = await redis.keys('alertas:*');
  if (claves.length > 0) await redis.del(claves);
}

const crear = async (datos) => {
  const alerta = await Alerta.create(datos);
  await invalidarCache();
  return alerta;
};

const listar = async (filtro = {}) => {
  const clave = `alertas:lista:${filtro.estado || 'todos'}`;
  const enCache = await redis.get(clave);
  if (enCache) return { datos: JSON.parse(enCache), origen: 'redis' };

  const alertas = await Alerta.find(filtro)
    .populate('plato', 'tipo ubicacion nivelActual umbralMinimo')
    .populate('sensor', 'codigo tipo');
  await redis.set(clave, JSON.stringify(alertas), { EX: TTL });
  return { datos: alertas, origen: 'mongodb' };
};

const obtenerPorId = async (id) => {
  const clave = `alertas:id:${id}`;
  const enCache = await redis.get(clave);
  if (enCache) return { datos: JSON.parse(enCache), origen: 'redis' };

  const alerta = await Alerta.findById(id)
    .populate('plato', 'tipo ubicacion nivelActual umbralMinimo')
    .populate('sensor', 'codigo tipo');
  if (alerta) await redis.set(clave, JSON.stringify(alerta), { EX: TTL });
  return { datos: alerta, origen: 'mongodb' };
};

const actualizar = async (id, datos) => {
  const alerta = await Alerta.findByIdAndUpdate(id, datos, {
    new: true,
    runValidators: true,
  });
  await invalidarCache();
  return alerta;
};

const eliminar = async (id) => {
  const alerta = await Alerta.findByIdAndDelete(id);
  await invalidarCache();
  return alerta;
};

module.exports = { crear, listar, obtenerPorId, actualizar, eliminar };