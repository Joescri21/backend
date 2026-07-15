const express = require('express');
const router = express.Router();
const servicioController = require('../controllers/servicioController');

// Rutas generales
router.post('/', servicioController.crearServicio);
router.get('/', servicioController.obtenerServicios);

// Rutas específicas que necesitan el ID del servicio
router.put('/:id', servicioController.actualizarServicio);
router.delete('/:id', servicioController.eliminarServicio);

module.exports = router;