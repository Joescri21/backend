const Caja = require('../models/Caja');
const Cita = require('../models/Cita'); 

// 1. Abrir la caja del día
const abrirCaja = async (req, res) => {
    try {
        const { montoInicial } = req.body;
        
        //Validar si ya hay una caja abierta hoy para no duplicar
        const cajaExistente = await Caja.findOne({ estado: 'Abierta' });
        if (cajaExistente) {
            return res.status(400).json({ ok: false, msg: 'Ya hay una caja abierta actualmente' });
        }

        const nuevaCaja = new Caja({
            montoInicial,
            usuario: req.usuario.id 
        });

        await nuevaCaja.save();
        res.status(201).json({ ok: true, caja: nuevaCaja });
    } catch (error) {
        console.log(error);
        res.status(500).json({ ok: false, msg: 'Error al abrir la caja' });
    }
};

// 2. Registrar un gasto (Egreso)
const registrarEgreso = async (req, res) => {
    try {
        const { id } = req.params; 
        const { concepto, monto } = req.body;

        const caja = await Caja.findById(id);
        if (!caja || caja.estado === 'Cerrada') {
            return res.status(400).json({ ok: false, msg: 'La caja no existe o ya está cerrada' });
        }

        caja.egresos.push({ concepto, monto });
        await caja.save();

        res.json({ ok: true, msg: 'Gasto registrado con éxito', caja });
    } catch (error) {
        console.log(error);
        res.status(500).json({ ok: false, msg: 'Error al registrar el egreso' });
    }
};

// 3. Cerrar caja calculando los ingresos reales de las citas
const cerrarCaja = async (req, res) => {
    try {
        const { id } = req.params;

        // 1. Buscar la caja activa
        const caja = await Caja.findById(id);
        if (!caja || caja.estado === 'Cerrada') {
            return res.status(400).json({ ok: false, msg: 'La caja ya está cerrada o no existe' });
        }

        // 2. Buscar las citas del día de hoy que estén en estado "Completado"
        // Definimos el inicio y fin del día actual
        const inicioDia = new Date();
        inicioDia.setHours(0, 0, 0, 0);
        const finDia = new Date();
        finDia.setHours(23, 59, 59, 999);

        const citasDelDia = await Cita.find({
            estado: 'Completado',
            fecha: { $gte: inicioDia, $lte: finDia }
        });

        // 3. Sumar ingresos por método de pago de forma dinámica
        let efectivo = 0;
        let transferencia = 0;
        let tarjeta = 0;

        citasDelDia.forEach(cita => {
            if (cita.metodoPago === 'Efectivo') efectivo += cita.montoPagado || 0;
            if (cita.metodoPago === 'Transferencia') transferencia += cita.montoPagado || 0;
            if (cita.metodoPago === 'Tarjeta') tarjeta += cita.montoPagado || 0;
        });

        // 4. Calcular el total de egresos
        const totalEgresos = caja.egresos.reduce((total, gasto) => total + gasto.monto, 0);

        // 5. El dinero físico final esperado en caja (Monto Inicial + Efectivo Entrante - Gastos)
        const efectivoEsperado = caja.montoInicial + efectivo - totalEgresos;

        // 6. Actualizamos los campos de la caja
        caja.ingresosEfectivo = efectivo;
        caja.ingresosTransferencia = transferencia;
        caja.ingresosTarjeta = tarjeta;
        caja.montoFinalCierre = efectivoEsperado; 
        caja.estado = 'Cerrada';

        await caja.save();

        res.json({ 
            ok: true, 
            msg: 'Caja cerrada exitosamente', 
            caja,
            resumen: {
                citasProcesadas: citasDelDia.length,
                totalTransferencias: transferencia,
                totalTarjetas: tarjeta
            }
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ ok: false, msg: 'Error al cerrar la caja' });
    }
};

module.exports = {
    abrirCaja,
    registrarEgreso,
    cerrarCaja
};