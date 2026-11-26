const reposicionService = require('../services/reposicion.service');

function manejar(error, res, next) {
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ error: error.message });
  }
  next(error);
}

exports.crear = async (req, res, next) => {
  try {
    const reposicion = await reposicionService.crear(req.body);
    res.status(201).json(reposicion);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.listar = async (req, res, next) => {
  try {
    const filtro = {};
    if (req.query.plato) filtro.plato = req.query.plato;
    const { datos, origen } = await reposicionService.listar(filtro);
    res.set('X-Cache', origen === 'redis' ? 'HIT' : 'MISS');
    res.json(datos);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.listarPorPlato = async (req, res, next) => {
  try {
    const { datos, origen } = await reposicionService.listar({ plato: req.params.id });
    res.set('X-Cache', origen === 'redis' ? 'HIT' : 'MISS');
    res.json(datos);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.obtenerPorId = async (req, res, next) => {
  try {
    const { datos, origen } = await reposicionService.obtenerPorId(req.params.id);
    if (!datos) return res.status(404).json({ error: 'Reposición no encontrada' });
    res.set('X-Cache', origen === 'redis' ? 'HIT' : 'MISS');
    res.json(datos);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.actualizar = async (req, res, next) => {
  try {
    const reposicion = await reposicionService.actualizar(req.params.id, req.body);
    if (!reposicion) return res.status(404).json({ error: 'Reposición no encontrada' });
    res.json(reposicion);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.eliminar = async (req, res, next) => {
  try {
    const reposicion = await reposicionService.eliminar(req.params.id);
    if (!reposicion) return res.status(404).json({ error: 'Reposición no encontrada' });
    res.json({ mensaje: 'Reposición eliminada' });
  } catch (error) {
    manejar(error, res, next);
  }
};