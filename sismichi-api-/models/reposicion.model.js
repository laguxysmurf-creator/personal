const mongoose = require('mongoose');

const reposicionSchema = new mongoose.Schema({
  plato: { type: mongoose.Schema.Types.ObjectId, ref: 'Plato', required: true },
  empleado: { type: mongoose.Schema.Types.ObjectId, ref: 'Empleado', required: true },
  alerta: { type: mongoose.Schema.Types.ObjectId, ref: 'Alerta' },
  cantidadRepuesta: { type: Number, required: true, min: 1 },
  observacion: { type: String, trim: true },
}, { timestamps: true });

module.exports = mongoose.model('Reposicion', reposicionSchema);