const Sensor = require('../models/sensor.model');
const Plato = require('../models/plato.model');

const crear = async (datos) => {
  const plato = await Plato.findById(datos.plato);
  if (!plato) {
    const error = new Error('El plato indicado no existe');
    error.name = 'ValidationError';
    throw error;
  }
  return Sensor.create(datos);
};

const listar = (filtro = {}) => Sensor.find(filtro).populate('plato');
const obtenerPorId = (id) => Sensor.findById(id).populate('plato');
const actualizar = (id, datos) =>
  Sensor.findByIdAndUpdate(id, datos, { new: true, runValidators: true });
const eliminar = (id) => Sensor.findByIdAndDelete(id);

module.exports = { crear, listar, obtenerPorId, actualizar, eliminar };