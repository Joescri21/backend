const jwt = require('jsonwebtoken');

const validarJWT = (req, res, next) => {
  const token = req.header('x-token') || req.header('authorization');

  if (!token) {
    return res.status(401).json({ ok: false, msg: 'Token no encontrado' });
  }

  const tokenValue = token.startsWith('Bearer ') ? token.slice(7) : token;
  const secretKey = process.env.JWT_SECRET || 'PALABRA_SECRETA_NAILS_POS';

  try {
    const payload = jwt.verify(tokenValue, secretKey);
    req.usuario = payload;
    next();
  } catch (error) {
    return res.status(401).json({ ok: false, msg: 'Token inválido' });
  }
};

module.exports = {
  validarJWT,
};
