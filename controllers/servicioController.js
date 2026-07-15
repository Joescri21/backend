const Servicio = require('../models/Services');

//1. Creamos un nuevo servicio (POST)
exports.crearServicio = async (req, res) => {
    try {
        const nuevoServicio = new Servicio(req.body);
        await nuevoServicio.save();
        res.status(201).json({
            ok: true,
            msg: 'Servicio creado con éxito 💅',
            data: nuevoServicio
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Hubo un fallo en el servidor al guardar el servicio.'
        });
    }
};

// 2. Obtener todos los servicios (GET)
exports.obtenerServicios = async (req, res) => {
    try {
        const servicios = await Servicio.find().sort({ fecha_creacion: -1 });
        res.json({
            ok: true,
            servicios
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Hubo un error al obtener los servicios'
        });
    }
};

// 3. Actualziar un servicio (PUT)
exports.actualizarServicio = async (req,res) => {
    try {
        const { id } = req.params;
        const servicioActualizado = await Servicio.findByIdAndUpdate(id, req.body, { new: true});

        if (!servicioActualizado) {
            return res.status(404).json({ ok: false, msg: 'No se encontró el servicio' });
        }

        res.status(200).json({
            ok: true,
            msg: 'Servicio actualizado correctamente 🔄',
            data: servicioActualizado
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, msg: 'Error al actualziar el servicio'});
    }
};

// 4. Eliminar un servicio (DELETE)
exports.eliminarServicio = async (req, res ) => {
    try{
        const { id } = req.params;
        await Servicio.findByIdAndDelete(id);
        res.json({
            ok: true,
            msg:'Servicio eliminado correctamente 🗑️'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, msg: 'Error al eliminar el servicio'});
    }
};