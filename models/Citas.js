const mongoose = require('mongoose');

const CitaSchema = new mongoose.Schema({
    cliente: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Cliente',
        required: [true, 'El nombre del cliente es obligatorio'],
    },
    servicio: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Servicio', // <-- Debe llamarse IGUAL que exportaste en Servicio.js
        required: [true, 'El servicio es obligatorio']
    },
    empleado: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Empleado', // <-- Debe llamarse IGUAL que exportaste en Empleado.js
        required: [true, 'La empleada que atiende es obligatoria']
    },
    fecha: {
        type: Date,
        required: [true, 'La fecha y hora son obligatorias']
    },
    total: {
        type: Number,
        required: [true, 'El total es obligatorio']
    },
    comision_generada: {
        type: Number,
        required: [true, 'La comisión generada es obligatoria']
    },
    metodo_pago: {
        type: String,
        enum: ['efectivo', 'transferencia', 'tarjeta', 'pendiente'],
        default: 'pendiente'
    },
    estado: {
        type: String,
        enum: ['pendiente', 'completada', 'cancelada'],
        default: 'pendiente'
    },
    notas: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Cita', CitaSchema);