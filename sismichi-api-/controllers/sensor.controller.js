const sensorService = require('../services/sensor.service');

function manejar(error, res, next) {
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ error: error.message });
  }
  if (error.code === 11000) {
    return res.status(400).json({ error: 'Ya existe un sensor con ese código' });
  }
  next(error);
}

exports.crear = async (req, res, next) => {
  try {
    res.status(201).json(await sensorService.crear(req.body));
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.listar = async (req, res, next) => {
  try {
    const filtro = {};
    if (req.query.tipo) filtro.tipo = req.query.tipo;
    if (req.query.plato) filtro.plato = req.query.plato;
    res.json(await sensorService.listar(filtro));
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.obtenerPorId = async (req, res, next) => {
  try {
    const sensor = await sensorService.obtenerPorId(req.params.id);
    if (!sensor) return res.status(404).json({ error: 'Sensor no encontrado' });
    res.json(sensor);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.actualizar = async (req, res, next) => {
  try {
    const sensor = await sensorService.actualizar(req.params.id, req.body);
    if (!sensor) return res.status(404).json({ error: 'Sensor no encontrado' });
    res.json(sensor);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.eliminar = async (req, res, next) => {
  try {
    const sensor = await sensorService.eliminar(req.params.id);
    if (!sensor) return res.status(404).json({ error: 'Sensor no encontrado' });
    res.status(204).send();
  } catch (error) {
    manejar(error, res, next);
  }
};