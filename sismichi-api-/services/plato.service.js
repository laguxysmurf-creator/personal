const Plato = require('../models/plato.model');
const { redis } = require('../config/redis');

const TTL = 60; // segundos

async function invalidarCache() {
  const claves = await redis.keys('platos:*');
  if (claves.length > 0) await redis.del(claves);
}

const crear = async (datos) => {
  const plato = await Plato.create(datos);
  await invalidarCache();
  return plato;
};

const listar = async (filtro = {}) => {
  const clave = `platos:lista:${filtro.tipo || 'todos'}`;
  const enCache = await redis.get(clave);
  if (enCache) return { datos: JSON.parse(enCache), origen: 'redis' };

  const platos = await Plato.find(filtro);
  await redis.set(clave, JSON.stringify(platos), { EX: TTL });
  return { datos: platos, origen: 'mongodb' };
};

const obtenerPorId = async (id) => {
  const clave = `platos:id:${id}`;
  const enCache = await redis.get(clave);
  if (enCache) return { datos: JSON.parse(enCache), origen: 'redis' };

  const plato = await Plato.findById(id);
  if (plato) await redis.set(clave, JSON.stringify(plato), { EX: TTL });
  return { datos: plato, origen: 'mongodb' };
};

const actualizar = async (id, datos) => {
  const plato = await Plato.findByIdAndUpdate(id, datos, {
    new: true,
    runValidators: true,
  });
  await invalidarCache();
  return plato;
};

const eliminar = async (id) => {
  const plato = await Plato.findByIdAndDelete(id);
  await invalidarCache();
  return plato;
};

module.exports = { crear, listar, obtenerPorId, actualizar, eliminar };