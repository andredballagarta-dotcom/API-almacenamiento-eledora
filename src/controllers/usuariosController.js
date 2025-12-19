// Controlador de Usuarios - RF03, RF08
// CRUD completo de usuarios

const { Usuario, Bitacora } = require('../models');

// Listar todos los usuarios
exports.listarUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll({
      order: [['fecha_creacion', 'DESC']]
    });
    
    res.status(200).json({
      total: usuarios.length,
      usuarios
    });
    
  } catch (error) {
    console.error('Error al listar usuarios:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudieron obtener los usuarios'
    });
  }
};

// Obtener un usuario por ID
exports.obtenerUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    
    const usuario = await Usuario.findByPk(id);
    
    if (!usuario) {
      return res.status(404).json({
        error: 'Usuario no encontrado',
        mensaje: 'No existe un usuario con ese ID'
      });
    }
    
    res.status(200).json({ usuario });
    
  } catch (error) {
    console.error('Error al obtener usuario:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudo obtener el usuario'
    });
  }
};

// Crear nuevo usuario
exports.crearUsuario = async (req, res) => {
  try {
    const { usuario, contraseña, nombre_completo, email, rol } = req.body;
    
    // Validar campos requeridos
    if (!usuario || !contraseña || !nombre_completo || !email || !rol) {
      return res.status(400).json({
        error: 'Datos incompletos',
        mensaje: 'Debe proporcionar todos los campos requeridos'
      });
    }
    
    // Validar longitud de contraseña
    if (contraseña.length < 6) {
      return res.status(400).json({
        error: 'Contraseña inválida',
        mensaje: 'La contraseña debe tener al menos 6 caracteres'
      });
    }
    
    // Verificar que el usuario no exista
    const usuarioExistente = await Usuario.findOne({ where: { usuario } });
    
    if (usuarioExistente) {
      return res.status(409).json({
        error: 'Usuario ya existe',
        mensaje: 'El nombre de usuario ya está registrado'
      });
    }
    
    // Verificar que el email no exista
    const emailExistente = await Usuario.findOne({ where: { email } });
    
    if (emailExistente) {
      return res.status(409).json({
        error: 'Email ya existe',
        mensaje: 'El correo electrónico ya está registrado'
      });
    }
    
    // Crear usuario
    const nuevoUsuario = await Usuario.create({
      usuario,
      contraseña,
      nombre_completo,
      email,
      rol
    });
    
    // Registrar en bitácora
    await Bitacora.create({
      usuario_id: req.usuario.id,
      accion: 'crear',
      recurso: 'usuario',
      recurso_id: nuevoUsuario.id,
      ip: req.ip,
      detalles: { usuario: nuevoUsuario.usuario, rol: nuevoUsuario.rol }
    });
    
    res.status(201).json({
      mensaje: 'Usuario creado exitosamente',
      usuario: nuevoUsuario
    });
    
  } catch (error) {
    console.error('Error al crear usuario:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudo crear el usuario'
    });
  }
};

// Actualizar usuario
exports.actualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre_completo, email, rol, activo } = req.body;
    
    const usuario = await Usuario.findByPk(id);
    
    if (!usuario) {
      return res.status(404).json({
        error: 'Usuario no encontrado',
        mensaje: 'No existe un usuario con ese ID'
      });
    }
    
    // Actualizar usuario
    await usuario.update({
      nombre_completo: nombre_completo || usuario.nombre_completo,
      email: email || usuario.email,
      rol: rol || usuario.rol,
      activo: activo !== undefined ? activo : usuario.activo
    });
    
    // Registrar en bitácora
    await Bitacora.create({
      usuario_id: req.usuario.id,
      accion: 'actualizar',
      recurso: 'usuario',
      recurso_id: usuario.id,
      ip: req.ip,
      detalles: req.body
    });
    
    res.status(200).json({
      mensaje: 'Usuario actualizado exitosamente',
      usuario
    });
    
  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudo actualizar el usuario'
    });
  }
};

// Eliminar (desactivar) usuario
exports.eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    
    const usuario = await Usuario.findByPk(id);
    
    if (!usuario) {
      return res.status(404).json({
        error: 'Usuario no encontrado',
        mensaje: 'No existe un usuario con ese ID'
      });
    }
    
    // Desactivar usuario en lugar de eliminarlo
    await usuario.update({ activo: false });
    
    // Registrar en bitácora
    await Bitacora.create({
      usuario_id: req.usuario.id,
      accion: 'eliminar',
      recurso: 'usuario',
      recurso_id: usuario.id,
      ip: req.ip
    });
    
    res.status(200).json({
      mensaje: 'Usuario desactivado exitosamente'
    });
    
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudo eliminar el usuario'
    });
  }
};
