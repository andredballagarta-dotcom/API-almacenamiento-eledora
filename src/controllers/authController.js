// Controlador de Autenticación - RF01
// Maneja el login de usuarios

const jwt = require('jsonwebtoken');
const { Usuario, Bitacora } = require('../models');

// Login de usuario
exports.login = async (req, res) => {
  try {
    const { usuario, contraseña } = req.body;
    
    // Validar que se envíen usuario y contraseña
    if (!usuario || !contraseña) {
      return res.status(400).json({
        error: 'Datos incompletos',
        mensaje: 'Debe proporcionar usuario y contraseña'
      });
    }
    
    // Buscar usuario en la base de datos
    const usuarioEncontrado = await Usuario.findOne({
      where: { usuario }
    });
    
    if (!usuarioEncontrado) {
      return res.status(401).json({
        error: 'Error en la autenticación',
        mensaje: 'Usuario o contraseña incorrectos'
      });
    }
    
    // Verificar que el usuario esté activo
    if (!usuarioEncontrado.activo) {
      return res.status(401).json({
        error: 'Usuario inactivo',
        mensaje: 'Este usuario ha sido desactivado'
      });
    }
    
    // Validar contraseña
    const contraseñaValida = await usuarioEncontrado.validarContraseña(contraseña);
    
    if (!contraseñaValida) {
      return res.status(401).json({
        error: 'Error en la autenticación',
        mensaje: 'Usuario o contraseña incorrectos'
      });
    }
    
    // Actualizar último acceso
    await usuarioEncontrado.update({
      ultimo_acceso: new Date()
    });
    
    // Crear token JWT
    const token = jwt.sign(
      {
        id: usuarioEncontrado.id,
        usuario: usuarioEncontrado.usuario,
        rol: usuarioEncontrado.rol
      },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    // Registrar en bitácora
    await Bitacora.create({
      usuario_id: usuarioEncontrado.id,
      accion: 'login',
      recurso: 'usuario',
      recurso_id: usuarioEncontrado.id,
      ip: req.ip,
      detalles: { usuario: usuarioEncontrado.usuario }
    });
    
    // Respuesta exitosa
    res.status(200).json({
      mensaje: 'Autenticación satisfactoria',
      token,
      usuario: {
        id: usuarioEncontrado.id,
        usuario: usuarioEncontrado.usuario,
        nombre_completo: usuarioEncontrado.nombre_completo,
        email: usuarioEncontrado.email,
        rol: usuarioEncontrado.rol
      }
    });
    
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'Ocurrió un error al procesar la solicitud'
    });
  }
};

// Logout de usuario
exports.logout = async (req, res) => {
  try {
    // Registrar en bitácora
    await Bitacora.create({
      usuario_id: req.usuario.id,
      accion: 'logout',
      recurso: 'usuario',
      recurso_id: req.usuario.id,
      ip: req.ip
    });
    
    res.status(200).json({
      mensaje: 'Sesión cerrada correctamente'
    });
    
  } catch (error) {
    console.error('Error en logout:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'Ocurrió un error al cerrar sesión'
    });
  }
};

// Obtener información del usuario actual
exports.getUsuarioActual = async (req, res) => {
  try {
    res.status(200).json({
      usuario: req.usuario
    });
  } catch (error) {
    console.error('Error al obtener usuario:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'Ocurrió un error al obtener información del usuario'
    });
  }
};
