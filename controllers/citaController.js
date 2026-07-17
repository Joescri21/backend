const Cita = require('../models/Citas');
const Servicio = require('../models/Services')

//1. Crear una cita 
exports.crearCita = async (req, res) => {
    try {
        const { cliente, servicio, empleado, fecha, estado, metodo_pago, notas } = req.body;

        const servicioEncontrado = await Servicio.findById(servicio);
        if (!servicioEncontrado) {
            return res.status(404).json({ ok: false, msg: 'El servicio seleccionado no existe' });
        }

        const porcentajeComision = servicioEncontrado.comision_fija; 
        const calculoComision = (servicioEncontrado.precio * porcentajeComision) / 100;

        const nuevaCita = new Cita({
            cliente,
            servicio,
            empleado,
            fecha,
            total: servicioEncontrado.precio,
            comision_generada: calculoComision,
            estado: estado || 'pendiente',
            metodo_pago: metodo_pago || 'pendiente',
            notas: notas || ''
        });

        // 1. Guardamos en la base de datos de forma normal
        await nuevaCita.save();
        
        // 2. SOLUCIÓN REAL: Populamos usando el método estático del Modelo Cita
        const citaPopulada = await Cita.populate(nuevaCita, [
            { path: 'cliente', select: 'nombre telefono' },
            { path: 'servicio', select: 'nombre precio' },
            { path: 'empleado', select: 'nombre apellido' }
        ]);
        
        // 3. Mandamos la cita ya mapeada con sus nombres correspondientes
        res.status(201).json({ 
            ok: true, 
            msg: 'Cita agendada con éxito 💅📅', 
            data: citaPopulada
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, msg: 'Error al registrar la cita' });
    }
};

// 2. Obtener todas las Citas (Igual que antes)
exports.obtenerCitas = async (req, res) => {
    try {
        const { fecha } = req.query;
        const query = {};

        if (fecha) {
            const inicio = new Date(fecha);
            inicio.setHours(0, 0, 0, 0);
            const fin = new Date(fecha);
            fin.setHours(23, 59, 59, 999);
            query.fecha = { $gte: inicio, $lte: fin };
        }

        const citas = await Cita.find(query)
            .populate('cliente', 'nombre telefono') // Trae nombre y cel de la clienta
            .populate('servicio', 'nombre precio')  // Trae detalles del servicio
            .populate('empleado', 'nombre apellido'); // Trae datos de la estilista

        res.status(200).json({
            ok: true,
            data: citas
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            ok: false, 
            msg: 'Error al obtener las citas' 
        });
    }
};

// 3. Actualizar estado de la cita (PUT) 
exports.actualizarCita = async (req, res) => {
    try {
        const { id } = req.params;
        
        // Al cobrar mandaremos en el body: { "estado": "completada", "metodo_pago": "efectivo" }
        const citaActualizada = await Cita.findByIdAndUpdate(id, req.body, { new: true })
            .populate('cliente', 'nombre telefono')
            .populate('servicio', 'nombre precio')
            .populate('empleado', 'nombre apellido');
        
        if (!citaActualizada) {
            return res.status(404).json({ ok: false, msg: 'Cita no encontrada' });
        }

        res.status(200).json({ ok: true, msg: 'Cita procesada con éxito 🔄', data: citaActualizada });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, msg: 'Error al actualizar la cita' });
    }
};