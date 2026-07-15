const Empleado = require('../models/Empleado');

// 1. Crear Empleada
exports.crearEmpleado = async (req, res) => {
    try {
        const nuevoEmpleado = new Empleado(req.body);
        await nuevoEmpleado.save();
        res.status(201).json({ ok: true, msg: 'Empleado registrado con éxito 💅👥', data: nuevoEmpleado });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, msg: 'Error al registrar al empleado' });
    }
};

// 2. Obtener todas las Empleadas
exports.obtenerEmpleados = async (req, res) => {
    try {
        const empleados = await Empleado.find();
        res.status(200).json({ ok: true, data: empleados });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, msg: 'Error al obtener los empleados' });
    }
};

// 3. Actualizar Empleada
exports.actualizarEmpleado = async (req, res) => {
    try {
        const { id } = req.params;
        const empleadoActualizado = await Empleado.findByIdAndUpdate(id, req.body, { new: true });
        if (!empleadoActualizado) return res.status(404).json({ ok: false, msg: 'Empleado no encontrado' });
        
        res.status(200).json({ ok: true, msg: 'Datos actualizados 🔄', data: empleadoActualizado });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, msg: 'Error al actualizar' });
    }
};

// 4. Eliminar Empleada
exports.eliminarEmpleado = async (req, res) => {
    try {
        const { id } = req.params;
        const empleadoEliminado = await Empleado.findByIdAndDelete(id);
        if (!empleadoEliminado) return res.status(404).json({ ok: false, msg: 'Empleado no encontrado' });
        
        res.status(200).json({ ok: true, msg: 'Empleado eliminado de la base de datos 🗑️' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, msg: 'Error al eliminar' });
    }
};