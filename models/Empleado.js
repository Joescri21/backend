const { default: mongoose } = require('mongoose');
const mongose = require('mongoose');

const EmpleadoSchema = new mongose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        trim: true
    },
    apellido: {
        type: String,
        required: [true, 'El apellido es obligatorio'],
        trim: true
    },
    sueldo_base: {
        type: Number,
        required: [true, 'El sueldo base es obligatorio'],
        min: [0, 'El sueldo no puede ser menor a 0']
    },
    activa: {
        type: Boolean,
        default: true // Por si alguna vez una empleada se va, solo la desactivamos en vez de borrar su historial
    },
    rol: {
        type: String,
        enum: ['ventas', 'admin', 'manicurista']
    }
    }, {
        timestamps: true
});

module.exports = mongoose.model('Empleado', EmpleadoSchema);