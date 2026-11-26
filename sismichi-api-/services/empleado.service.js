const Empleado = require('../models/empleado.model');
const { redis } = require('../config/redis');

const TTL = 60; // segundos

async function invalidarCache() {
  const claves = await redis.keys('empleados:*');
  if (claves.length > 0) await redis.del(claves);
}

const crear = async (datos) => {
  const empleado = await Empleado.create(datos);
  await invalidarCache();
  return empleado;
};

const listar = async (filtro = {}) => {
  const clave = `empleados:lista:${filtro.turno || 'todos'}`;
  const enCache = await redis.get(clave);
  if (enCache) return { datos: JSON.parse(enCache), origen: 'redis' };

  const empleados = await Empleado.find(filtro);
  await redis.set(clave, JSON.stringify(empleados), { EX: TTL });
  return { datos: empleados, origen: 'mongodb' };
};

const obtenerPorId = async (id) => {
  const clave = `empleados:id:${id}`;
  const enCache = await redis.get(clave);
  if (enCache) return { datos: JSON.parse(enCache), origen: 'redis' };

  const empleado = await Empleado.findById(id);
  if (empleado) await redis.set(clave, JSON.stringify(empleado), { EX: TTL });
  return { datos: empleado, origen: 'mongodb' };
};

const actualizar = async (id, datos) => {
  const empleado = await Empleado.findByIdAndUpdate(id, datos, {
    new: true,
    runValidators: true,
  });
  await invalidarCache();
  return empleado;
};

const eliminar = async (id) => {
  const empleado = await Empleado.findByIdAndDelete(id);
  await invalidarCache();
  return empleado;
};

module.exports = { crear, listar, obtenerPorId, actualizar, eliminar };