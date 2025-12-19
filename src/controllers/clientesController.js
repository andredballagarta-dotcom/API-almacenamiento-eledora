// Controlador de Clientes - RF04
// CRUD completo de clientes

const { Cliente, Bitacora } = require('../models');

// Listar todos los clientes
exports.listarClientes = async (req, res) => {
  try {
    const clientes = await Cliente.findAll({
      order: [['fecha_creacion', 'DESC']]
    });
    
    res.status(200).json({
      total: clientes.length,
      clientes
    });
    
  } catch (error) {
    console.error('Error al listar clientes:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudieron obtener los clientes'
    });
  }
};

// Obtener un cliente por ID
exports.obtenerCliente = async (req, res) => {
  try {
    const { id } = req.params;
    
    const cliente = await Cliente.findByPk(id, {
      include: [{
        association: 'equipos'
      }]
    });
    
    if (!cliente) {
      return res.status(404).json({
        error: 'Cliente no encontrado',
        mensaje: 'No existe un cliente con ese ID'
      });
    }
    
    res.status(200).json({ cliente });
    
  } catch (error) {
    console.error('Error al obtener cliente:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudo obtener el cliente'
    });
  }
};

// Crear nuevo cliente
exports.crearCliente = async (req, res) => {
  try {
    const { nombre, empresa, telefono, email, direccion } = req.body;
    
    // Validar campos requeridos
    if (!nombre || !telefono) {
      return res.status(400).json({
        error: 'Datos incompletos',
        mensaje: 'Debe proporcionar nombre y teléfono'
      });
    }
    
    // Crear cliente
    const nuevoCliente = await Cliente.create({
      nombre,
      empresa,
      telefono,
      email,
      direccion
    });
    
    // Registrar en bitácora
    await Bitacora.create({
      usuario_id: req.usuario.id,
      accion: 'crear',
      recurso: 'cliente',
      recurso_id: nuevoCliente.id,
      ip: req.ip,
      detalles: { nombre: nuevoCliente.nombre }
    });
    
    res.status(201).json({
      mensaje: 'Cliente creado exitosamente',
      cliente: nuevoCliente
    });
    
  } catch (error) {
    console.error('Error al crear cliente:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudo crear el cliente'
    });
  }
};

// Actualizar cliente
exports.actualizarCliente = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, empresa, telefono, email, direccion, activo } = req.body;
    
    const cliente = await Cliente.findByPk(id);
    
    if (!cliente) {
      return res.status(404).json({
        error: 'Cliente no encontrado',
        mensaje: 'No existe un cliente con ese ID'
      });
    }
    
    // Actualizar cliente
    await cliente.update({
      nombre: nombre || cliente.nombre,
      empresa: empresa || cliente.empresa,
      telefono: telefono || cliente.telefono,
      email: email || cliente.email,
      direccion: direccion || cliente.direccion,
      activo: activo !== undefined ? activo : cliente.activo
    });
    
    // Registrar en bitácora
    await Bitacora.create({
      usuario_id: req.usuario.id,
      accion: 'actualizar',
      recurso: 'cliente',
      recurso_id: cliente.id,
      ip: req.ip,
      detalles: req.body
    });
    
    res.status(200).json({
      mensaje: 'Cliente actualizado exitosamente',
      cliente
    });
    
  } catch (error) {
    console.error('Error al actualizar cliente:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudo actualizar el cliente'
    });
  }
};

// Eliminar (desactivar) cliente
exports.eliminarCliente = async (req, res) => {
  try {
    const { id } = req.params;
    
    const cliente = await Cliente.findByPk(id);
    
    if (!cliente) {
      return res.status(404).json({
        error: 'Cliente no encontrado',
        mensaje: 'No existe un cliente con ese ID'
      });
    }
    
    // Desactivar cliente
    await cliente.update({ activo: false });
    
    // Registrar en bitácora
    await Bitacora.create({
      usuario_id: req.usuario.id,
      accion: 'eliminar',
      recurso: 'cliente',
      recurso_id: cliente.id,
      ip: req.ip
    });
    
    res.status(200).json({
      mensaje: 'Cliente desactivado exitosamente'
    });
    
  } catch (error) {
    console.error('Error al eliminar cliente:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudo eliminar el cliente'
    });
  }
};
