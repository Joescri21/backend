const Cliente = require('../models/Cliente');
const Cita = require('../models/Citas');

// 1. Registrar una nueva clienta
exports.crearCliente = async (req, res) => {
    try {
        const nuevoCliente = new Cliente(req.body);
        await nuevoCliente.save();
        res.status(201).json({ ok: true, msg: 'Clienta registrada con éxito 💅📱', data: nuevoCliente });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, msg: 'Error al registrar a la clienta' });
    }
};

// 2. Obtener todas las clientas
exports.obtenerClientes = async (req, res) => {
    try {
        const clientes = await Cliente.find();
        res.status(200).json({ ok: true, data: clientes });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, msg: 'Error al obtener las clientas' });
    }
};

// 3. Actualizar datos de la clienta (PUT)
exports.actualizarCliente = async (req, res) => {
    try {
        const { id } = req.params;
        const clienteActualizado = await Cliente.findByIdAndUpdate(id, req.body, { new: true });
        
        if (!clienteActualizado) {
            return res.status(404).json({ ok: false, msg: 'Clienta no encontrada' });
        }

        res.status(200).json({
            ok: true,
            msg: 'Datos de la clienta actualizados con éxito 🔄',
            data: clienteActualizado
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, msg: 'Error al actualizar la clienta' });
    }
};

// 4. Eliminar clienta (DELETE)
exports.eliminarCliente = async (req, res) => {
    try {
        const { id } = req.params;
        const clienteEliminado = await Cliente.findByIdAndDelete(id);
        
        if (!clienteEliminado) {
            return res.status(404).json({ ok: false, msg: 'Clienta no encontrada' });
        }

        res.status(200).json({
            ok: true,
            msg: 'Clienta eliminada de la base de datos 🗑️'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, msg: 'Error al eliminar la clienta' });
    }
};

// 5. Historial de citas
exports.obtenerHistorialCita = async (req, res) => {
    try {
        const { id } = req.params;

        // Buscamos todas las citas asociadas al ID de esta clienta
        const historial = await Cita.find({ clienta: id })
                                    .populate('servicio')
                                    .sort({ fecha_creacion: -1 }); // De la más reciente a la más vieja

        res.json({
            ok: true,
            historial
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, msg: 'Error al obtener el historial de la clienta' });
    }
};