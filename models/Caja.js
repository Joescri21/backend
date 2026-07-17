const { Schema, model } = require('mongoose');

const CajaSchema = Schema({
    montoInicial: {
        type: Number,
        required: [true, 'El monto inicial es obligatorio'],
        default: 0,
    },
    ingresosEfectivo: {
        type: Number,
        default: 0,
    },
    ingresosTransferencia: {
        type: Number,
        default: 0,
    },
    ingresosTarjeta: {
        type: Number,
        default: 0,
    },
    egresos: [{
        concepto: { type: String, required: true},
        monto: { type: Number, required: true}
    }],
    montoFinalCierre: {
        type: Number,
        default: 0,
    },
    estado: {
        type: String,
        enum: ['Abierta', 'Cerrada'],
        default: 'Abierta',
    },
    fecha: {
        type: Date,
        default: Date.now
    },
    usuario: {
        type: Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    }
}, { timestamps: true });

module.exports = model('Caja', CajaSchema);