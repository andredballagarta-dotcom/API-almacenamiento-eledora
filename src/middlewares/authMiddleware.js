// Middleware de autenticación
// Verifica que el usuario tenga un token JWT válido

const jwt = require('jsonwebtoken');
const { Usuario } = require('../models');

// Verificar token JWT
const verificarToken = async (req, res, next) => {
  try {
    // Obtener token del header Authorization
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({
        error: 'Acceso no autorizado',
        mensaje: 'No se proporcionó token de autenticación'
      });
    }
    
    // Verificar que el token sea válido
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Buscar usuario en la base de datos
    const usuario = await Usuario.findByPk(decoded.id);
    
    if (!usuario) {
      return res.status(401).json({
        error: 'Usuario no encontrado',
        mensaje: 'El token no corresponde a un usuario válido'
      });
    }
    
    if (!usuario.activo) {
      return res.status(401).json({
        error: 'Usuario inactivo',
        mensaje: 'Este usuario ha sido desactivado'
      });
    }
    
    // Guardar usuario en el request para usarlo en los controladores
    req.usuario = usuario;
    
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        error: 'Token expirado',
        mensaje: 'La sesión ha expirado, por favor inicie sesión nuevamente'
      });
    }
    
    return res.status(401).json({
      error: 'Token inválido',
      mensaje: 'El token proporcionado no es válido'
    });
  }
};

// Verificar que el usuario sea administrador
const verificarAdmin = (req, res, next) => {
  if (req.usuario.rol !== 'Administrador') {
    return res.status(403).json({
      error: 'Acceso denegado',
      mensaje: 'Solo los administradores pueden realizar esta acción'
    });
  }
  next();
};

// Verificar permisos específicos por rol
const verificarRol = (rolesPermitidos) => {
  return (req, res, next) => {
    if (!rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({
        error: 'Acceso denegado',
        mensaje: `Solo los usuarios con rol ${rolesPermitidos.join(', ')} pueden realizar esta acción`
      });
    }
    next();
  };
};

module.exports = {
  verificarToken,
  verificarAdmin,
  verificarRol
};
