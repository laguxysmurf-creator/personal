const platoService = require('../services/plato.service');

function manejar(error, res, next) {
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ error: error.message });
  }
  next(error);
}

exports.crear = async (req, res, next) => {
  try {
    const plato = await platoService.crear(req.body);
    res.status(201).json(plato);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.listar = async (req, res, next) => {
  try {
    const filtro = {};
    if (req.query.tipo) filtro.tipo = req.query.tipo;
    const { datos, origen } = await platoService.listar(filtro);
    res.set('X-Cache', origen === 'redis' ? 'HIT' : 'MISS');
    res.json(datos);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.obtenerPorId = async (req, res, next) => {
  try {
    const { datos, origen } = await platoService.obtenerPorId(req.params.id);
    if (!datos) return res.status(404).json({ error: 'Plato no encontrado' });
    res.set('X-Cache', origen === 'redis' ? 'HIT' : 'MISS');
    res.json(datos);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.actualizar = async (req, res, next) => {
  try {
    const plato = await platoService.actualizar(req.params.id, req.body);
    if (!plato) return res.status(404).json({ error: 'Plato no encontrado' });
    res.json(plato);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.eliminar = async (req, res, next) => {
  try {
    const plato = await platoService.eliminar(req.params.id);
    if (!plato) return res.status(404).json({ error: 'Plato no encontrado' });
    res.json({ mensaje: 'Plato eliminado' });
  } catch (error) {
    manejar(error, res, next);
  }
};