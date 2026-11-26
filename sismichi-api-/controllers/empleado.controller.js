const empleadoService = require('../services/empleado.service');

function manejar(error, res, next) {
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ error: error.message });
  }
  if (error.code === 11000) {
    return res.status(400).json({ error: 'Ya existe un empleado con ese RUT' });
  }
  next(error);
}

exports.crear = async (req, res, next) => {
  try {
    const empleado = await empleadoService.crear(req.body);
    res.status(201).json(empleado);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.listar = async (req, res, next) => {
  try {
    const filtro = {};
    if (req.query.turno) filtro.turno = req.query.turno;
    const { datos, origen } = await empleadoService.listar(filtro);
    res.set('X-Cache', origen === 'redis' ? 'HIT' : 'MISS');
    res.json(datos);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.obtenerPorId = async (req, res, next) => {
  try {
    const { datos, origen } = await empleadoService.obtenerPorId(req.params.id);
    if (!datos) return res.status(404).json({ error: 'Empleado no encontrado' });
    res.set('X-Cache', origen === 'redis' ? 'HIT' : 'MISS');
    res.json(datos);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.actualizar = async (req, res, next) => {
  try {
    const empleado = await empleadoService.actualizar(req.params.id, req.body);
    if (!empleado) return res.status(404).json({ error: 'Empleado no encontrado' });
    res.json(empleado);
  } catch (error) {
    manejar(error, res, next);
  }
};

exports.eliminar = async (req, res, next) => {
  try {
    const empleado = await empleadoService.eliminar(req.params.id);
    if (!empleado) return res.status(404).json({ error: 'Empleado no encontrado' });
    res.json({ mensaje: 'Empleado eliminado' });
  } catch (error) {
    manejar(error, res, next);
  }
};