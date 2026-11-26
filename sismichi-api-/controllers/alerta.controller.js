const alertaService = require('../services/alerta.service');

function manejar(error, res, next) {
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ error: error.message });
  }
  next(error);
}

exports.crear = async (req, res, next) => {
  try {
    const alerta = await alertaService.crear(req.body);
    res.status(201).json(alerta);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.listar = async (req, res, next) => {
  try {
    const filtro = {};
    if (req.query.estado) filtro.estado = req.query.estado;
    const { datos, origen } = await alertaService.listar(filtro);
    res.set('X-Cache', origen === 'redis' ? 'HIT' : 'MISS');
    res.json(datos);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.obtenerPorId = async (req, res, next) => {
  try {
    const { datos, origen } = await alertaService.obtenerPorId(req.params.id);
    if (!datos) return res.status(404).json({ error: 'Alerta no encontrada' });
    res.set('X-Cache', origen === 'redis' ? 'HIT' : 'MISS');
    res.json(datos);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.actualizar = async (req, res, next) => {
  try {
    const alerta = await alertaService.actualizar(req.params.id, req.body);
    if (!alerta) return res.status(404).json({ error: 'Alerta no encontrada' });
    res.json(alerta);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.eliminar = async (req, res, next) => {
  try {
    const alerta = await alertaService.eliminar(req.params.id);
    if (!alerta) return res.status(404).json({ error: 'Alerta no encontrada' });
    res.json({ mensaje: 'Alerta eliminada' });
  } catch (error) {
    manejar(error, res, next);
  }
};