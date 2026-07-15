const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Registrar usuario -> POST /api/auth/register
router.post('/register', authController.registrarUsuario);

// Login -> POST /api/auth/login
router.post('/login', authController.loginUsuario);

module.exports = router;