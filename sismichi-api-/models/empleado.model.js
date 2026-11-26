const mongoose = require('mongoose');

const empleadoSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  rut: { type: String, required: true, unique: true, trim: true },
  turno: { type: String, enum: ['mañana', 'tarde'], required: true },
  activo: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Empleado', empleadoSchema);