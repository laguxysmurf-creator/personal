const Reposicion = require('../models/reposicion.model');
const Plato = require('../models/plato.model');
const Alerta = require('../models/alerta.model');
const { redis } = require('../config/redis');

const TTL = 60; // segundos

async function invalidarCache() {
  const claves = await redis.keys('reposiciones:*');
  if (claves.length > 0) await redis.del(claves);
}

const crear = async (datos) => {
  const reposicion = await Reposicion.create(datos);

  // Actualizar el nivelActual del plato sin superar su capacidad
  const plato = await Plato.findById(datos.plato);
  if (plato) {
    plato.nivelActual = Math.min(plato.capacidad, plato.nivelActual + datos.cantidadRepuesta);
    await plato.save();
    const clavesPlatos = await redis.keys('platos:*');
    if (clavesPlatos.length > 0) await redis.del(clavesPlatos);
  }

  // Si atendió una alerta, marcarla como atendida
  if (datos.alerta) {
    await Alerta.findByIdAndUpdate(datos.alerta, { estado: 'atendida' });
    const clavesAlertas = await redis.keys('alertas:*');
    if (clavesAlertas.length > 0) await redis.del(clavesAlertas);
  }

  await invalidarCache();
  return reposicion;
};

const listar = async (filtro = {}) => {
  const clave = `reposiciones:lista:${filtro.plato || 'todos'}`;
  const enCache = await redis.get(clave);
  if (enCache) return { datos: JSON.parse(enCache), origen: 'redis' };

  const reposiciones = await Reposicion.find(filtro)
    .populate('plato', 'tipo ubicacion nivelActual capacidad')
    .populate('empleado', 'nombre rut turno')
    .populate('alerta', 'mensaje estado');
  await redis.set(clave, JSON.stringify(reposiciones), { EX: TTL });
  return { datos: reposiciones, origen: 'mongodb' };
};

const obtenerPorId = async (id) => {
  const clave = `reposiciones:id:${id}`;
  const enCache = await redis.get(clave);
  if (enCache) return { datos: JSON.parse(enCache), origen: 'redis' };

  const reposicion = await Reposicion.findById(id)
    .populate('plato', 'tipo ubicacion nivelActual capacidad')
    .populate('empleado', 'nombre rut turno')
    .populate('alerta', 'mensaje estado');
  if (reposicion) await redis.set(clave, JSON.stringify(reposicion), { EX: TTL });
  return { datos: reposicion, origen: 'mongodb' };
};

const actualizar = async (id, datos) => {
  const reposicion = await Reposicion.findByIdAndUpdate(id, datos, {
    new: true,
    runValidators: true,
  });
  await invalidarCache();
  return reposicion;
};

const eliminar = async (id) => {
  const reposicion = await Reposicion.findByIdAndDelete(id);
  await invalidarCache();
  return reposicion;
};

module.exports = { crear, listar, obtenerPorId, actualizar, eliminar };