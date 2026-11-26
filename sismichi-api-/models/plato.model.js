const mongoose = require('mongoose');

const platoSchema = new mongoose.Schema(
  {
    tipo: { type: String, enum: ['comida', 'agua'], required: true },
    ubicacion: { type: String, required: true, trim: true },
    capacidad: { type: Number, required: true, min: 1 },
    nivelActual: { type: Number, required: true, min: 0 },
    umbralMinimo: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Plato', platoSchema);