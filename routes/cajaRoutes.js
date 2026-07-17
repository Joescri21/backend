const { Router } = require('express');
const { abrirCaja, obtenerCajaActiva, registrarEgreso, cerrarCaja } = require('../controllers/cajaController');
const { validarJWT } = require('../middlewares/validar-jwt'); // Tu middleware de seguridad

const router = Router();

// Todas las operaciones de caja requerirán estar logueado
router.use(validarJWT);

// GET -> /api/caja/activa
router.get('/activa', obtenerCajaActiva);

// POST -> /api/caja
router.post('/', abrirCaja);

// PUT -> /api/caja/egreso/:id
router.put('/egreso/:id', registrarEgreso);

// PUT -> /api/caja/cierre/:id
router.put('/cierre/:id', cerrarCaja);

module.exports = router;