const { Schema, model } = requiere('mongoose');

const CajaSchema = Schema({
    montoInicial:{
        type: Number,
        required: [true, 'El monto inicial es obligatorio'],
        default: 0
    },
    ingresosEfectivo: {
        type:Number,
        defulat:0
    },
    ingresosTransferencia: {
        type:number,
        default:0
    },
    ingresoTarjeta:{
        type: Number,
        default:0
    },
    egresos: [{
        concepto: { type: String, required: true},
        monto: { type: Number, required: true}
    }],
    montoFinalCierre:{
        type: Number,
        default: 0
    },
    estado:{
        type: String,
        enum: ['Abierto, Cerrado'],
        default: 'Abierto'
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