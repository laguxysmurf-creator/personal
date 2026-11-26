const mongoose = require('mongoose');

const alertaSchema = new mongoose.Schema({
  plato: { type: mongoose.Schema.Types.ObjectId, ref: 'Plato', required: true },
  sensor: { type: mongoose.Schema.Types.ObjectId, ref: 'Sensor' },
  mensaje: { type: String, required: true, trim: true },
  nivelDetectado: { type: Number, required: true, min: 0 },
  estado: { type: String, enum: ['pendiente', 'atendida'], default: 'pendiente' },
}, { timestamps: true });

module.exports = mongoose.model('Alerta', alertaSchema);