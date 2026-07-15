const mongoose = require('mongoose');

const ClienteSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre de la clienta es obligatorio'],
        trim: true
    },
    telefono: {
        type: String,
        required: [true, 'El telefono es obligatorio']
    },
    notas: {
        type: String,
        default: ''
    }
},{
    timestamps: true
})

module.exports = mongoose.model('Cliente' , ClienteSchema);