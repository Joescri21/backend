const { Router } = require('express');
const { abrirCaja, registrarEgreso, cerrarCaja } = require('../controllers/caja');
const { validarJWT } = require('../middlewares/validar-jwt'); // Tu middleware de seguridad

const router = Router();

// Todas las operaciones de caja requerirán estar logueado
router.use(validarJWT);

// POST -> /api/caja
router.post('/', abrirCaja);

// PUT -> /api/caja/egreso/:id
router.put('/egreso/:id', registrarEgreso);

// PUT -> /api/caja/cierre/:id
router.put('/cierre/:id', cerrarCaja);

module.exports = router;