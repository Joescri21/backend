const mongoose = require('mongoose');

const ServicioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre del servicio es obligatorio'],
        trim: true 
    },
    precio: {
        type: Number,
        required: [true, 'El precio es obligatorio'],
        min: [0, 'El precio no puede ser menor a 0']
    },
    comision_fija: {
        type: Number,
        required: [true, 'La comisión para la empleada es obligatoria'],
        min: [0, 'La comisión no puede ser menor a 0']
    },
    tiempo_minutos: {
        type: Number,
        default: 60 // Tiempo estimado por defecto si no se ingresa uno
    }
}, {
    timestamps: true // Esto crea automáticamente campos de "creado el" y "actualizado el" (createdAt, updatedAt)
});

// Exportamos el modelo para usarlo en nuestras rutas
module.exports = mongoose.model('Servicio', ServicioSchema);