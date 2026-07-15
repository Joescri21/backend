const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UsuarioSchema = mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    username: { 
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    },
    rol: {
        type: String,
        enum: ['admin', 'ventas'],
        default: 'ventas'
    },
    fecha_creacion: {
        type: Date,
        default: Date.now()
    }
});

// Encriptar contraseña automáticamente antes de guardar
UsuarioSchema.pre('save', async function() {
    if (!this.isModified('password')) {
        return; 
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Método para comparar contraseñas en el Login
UsuarioSchema.methods.compararPassword = async function(passwordCandidata) {
    return await bcrypt.compare(passwordCandidata, this.password);
};

module.exports = mongoose.model('Usuario', UsuarioSchema);