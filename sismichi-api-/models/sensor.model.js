const mongoose = require('mongoose');

const sensorSchema = new mongoose.Schema(
  {
    codigo: { type: String, required: true, unique: true, trim: true },
    tipo: { type: String, enum: ['nivel', 'peso'], required: true },
    activo: { type: Boolean, default: true },
    ultimaLectura: { type: Number, min: 0, default: 0 },
    plato: { type: mongoose.Schema.Types.ObjectId, ref: 'Plato', required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Sensor', sensorSchema);