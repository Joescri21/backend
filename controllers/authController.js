const Usuario = require('../models/Usuario');
const jwt = require('jsonwebtoken');

// 1. Registrar Usuario (Solo accesible por Admin)
exports.registrarUsuario = async (req, res) => {
    try {
        const { username, password } = req.body;
        const usernameNormalizado = username?.trim?.().toLowerCase?.() || username;

        // Validar si ya existe el nombre de usuario
        let usuarioExistente = await Usuario.findOne({ username: usernameNormalizado });
        if (usuarioExistente) {
            return res.status(400).json({ ok: false, msg: 'Ese nombre de usuario ya está ocupado' });
        }

        const nuevoUsuario = new Usuario({ ...req.body, username: usernameNormalizado });
        await nuevoUsuario.save();

        res.status(201).json({
            ok: true,
            msg: '¡Usuario registrado con éxito! 👤'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, msg: 'Error al registrar usuario' });
    }
};

// 2. Login de Usuario 🔐
exports.loginUsuario = async (req, res) => {
    try {
        const { username, password } = req.body;
        const usernameNormalizado = username?.trim?.().toLowerCase?.() || username;

        // Verificar si el username existe
        const usuario = await Usuario.findOne({ username: usernameNormalizado });
        if (!usuario) {
            return res.status(400).json({ ok: false, msg: 'El usuario no existe' });
        }

        // Verificar la contraseña usando el método del Schema
        const passwordCorrecto = await usuario.compararPassword(password);
        if (!passwordCorrecto) {
            return res.status(400).json({ ok: false, msg: 'Contraseña incorrecta' });
        }

        // Crear el Token JWT (Válido por 24 horas)
        const secretKey = process.env.JWT_SECRET || 'PALABRA_SECRETA_NAILS_POS';
        const token = jwt.sign(
            { id: usuario._id, rol: usuario.rol, nombre: usuario.nombre },
            secretKey,
            { expiresIn: '24h' }
        );

        res.json({
            ok: true,
            msg: '¡Bienvenido al sistema! 🎉',
            token,
            usuario: {
                nombre: usuario.nombre,
                username: usuario.username,
                rol: usuario.rol
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, msg: 'Error en el servidor al autenticar' });
    }
};