// Controlador de Equipos - RF02, RF05
// CRUD completo de equipos y gestión de estados

const { Equipo, Cliente, Bitacora } = require('../models');

// Listar todos los equipos
exports.listarEquipos = async (req, res) => {
  try {
    const { estado } = req.query;
    
    // Filtrar por estado si se proporciona
    const where = estado ? { estado } : {};
    
    const equipos = await Equipo.findAll({
      where,
      include: [{
        model: Cliente,
        as: 'cliente',
        attributes: ['id', 'nombre', 'empresa', 'telefono']
      }],
      order: [['fecha_creacion', 'DESC']]
    });
    
    res.status(200).json({
      total: equipos.length,
      equipos
    });
    
  } catch (error) {
    console.error('Error al listar equipos:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudieron obtener los equipos'
    });
  }
};

// Obtener un equipo por ID
exports.obtenerEquipo = async (req, res) => {
  try {
    const { id } = req.params;
    
    const equipo = await Equipo.findByPk(id, {
      include: [{
        model: Cliente,
        as: 'cliente'
      }]
    });
    
    if (!equipo) {
      return res.status(404).json({
        error: 'Equipo no encontrado',
        mensaje: 'No existe un equipo con ese ID'
      });
    }
    
    res.status(200).json({ equipo });
    
  } catch (error) {
    console.error('Error al obtener equipo:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudo obtener el equipo'
    });
  }
};

// Crear nuevo equipo
exports.crearEquipo = async (req, res) => {
  try {
    const {
      descripcion,
      procesador,
      ram,
      ssd,
      tipo_pantalla,
      pulgadas,
      estado,
      ubicacion,
      notas,
      cliente_id
    } = req.body;
    
    // Validar campos requeridos
    if (!descripcion || !procesador || !ram || !ssd) {
      return res.status(400).json({
        error: 'Datos incompletos',
        mensaje: 'Debe proporcionar descripción, procesador, RAM y SSD'
      });
    }
    
    // Verificar que el cliente exista si se proporciona
    if (cliente_id) {
      const cliente = await Cliente.findByPk(cliente_id);
      if (!cliente) {
        return res.status(404).json({
          error: 'Cliente no encontrado',
          mensaje: 'El cliente especificado no existe'
        });
      }
    }
    
    // Crear equipo
    const nuevoEquipo = await Equipo.create({
      descripcion,
      procesador,
      ram,
      ssd,
      tipo_pantalla,
      pulgadas,
      estado: estado || 'almacen',
      ubicacion,
      notas,
      cliente_id
    });
    
    // Registrar en bitácora
    await Bitacora.create({
      usuario_id: req.usuario.id,
      accion: 'crear',
      recurso: 'equipo',
      recurso_id: nuevoEquipo.id,
      ip: req.ip,
      detalles: { descripcion: nuevoEquipo.descripcion }
    });
    
    res.status(201).json({
      mensaje: 'Equipo registrado exitosamente',
      equipo: nuevoEquipo
    });
    
  } catch (error) {
    console.error('Error al crear equipo:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudo crear el equipo'
    });
  }
};

// Actualizar equipo
exports.actualizarEquipo = async (req, res) => {
  try {
    const { id } = req.params;
    
    const equipo = await Equipo.findByPk(id);
    
    if (!equipo) {
      return res.status(404).json({
        error: 'Equipo no encontrado',
        mensaje: 'No existe un equipo con ese ID'
      });
    }
    
    // Guardar estado anterior para detectar cambios
    const estadoAnterior = equipo.estado;
    
    // Actualizar equipo
    await equipo.update(req.body);
    
    // Si cambió el estado, registrar en bitácora especial
    if (req.body.estado && req.body.estado !== estadoAnterior) {
      await Bitacora.create({
        usuario_id: req.usuario.id,
        accion: 'cambio_estado',
        recurso: 'equipo',
        recurso_id: equipo.id,
        ip: req.ip,
        detalles: {
          estado_anterior: estadoAnterior,
          estado_nuevo: req.body.estado
        }
      });
    } else {
      // Registro normal de actualización
      await Bitacora.create({
        usuario_id: req.usuario.id,
        accion: 'actualizar',
        recurso: 'equipo',
        recurso_id: equipo.id,
        ip: req.ip,
        detalles: req.body
      });
    }
    
    res.status(200).json({
      mensaje: 'Equipo actualizado exitosamente',
      equipo
    });
    
  } catch (error) {
    console.error('Error al actualizar equipo:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudo actualizar el equipo'
    });
  }
};

// Cambiar estado de equipo (RF05)
exports.cambiarEstado = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;
    
    // Validar que se proporcione el estado
    if (!estado) {
      return res.status(400).json({
        error: 'Datos incompletos',
        mensaje: 'Debe proporcionar el nuevo estado'
      });
    }
    
    // Validar que el estado sea válido
    const estadosValidos = ['almacen', 'reparacion', 'alistamiento', 'salida'];
    if (!estadosValidos.includes(estado)) {
      return res.status(400).json({
        error: 'Estado inválido',
        mensaje: `El estado debe ser: ${estadosValidos.join(', ')}`
      });
    }
    
    const equipo = await Equipo.findByPk(id);
    
    if (!equipo) {
      return res.status(404).json({
        error: 'Equipo no encontrado',
        mensaje: 'No existe un equipo con ese ID'
      });
    }
    
    const estadoAnterior = equipo.estado;
    
    // Actualizar estado
    await equipo.update({ estado });
    
    // Registrar en bitácora
    await Bitacora.create({
      usuario_id: req.usuario.id,
      accion: 'cambio_estado',
      recurso: 'equipo',
      recurso_id: equipo.id,
      ip: req.ip,
      detalles: {
        estado_anterior: estadoAnterior,
        estado_nuevo: estado
      }
    });
    
    res.status(200).json({
      mensaje: 'Estado del equipo actualizado exitosamente',
      equipo,
      cambio: {
        anterior: estadoAnterior,
        nuevo: estado
      }
    });
    
  } catch (error) {
    console.error('Error al cambiar estado:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudo cambiar el estado del equipo'
    });
  }
};

// Eliminar equipo
exports.eliminarEquipo = async (req, res) => {
  try {
    const { id } = req.params;
    
    const equipo = await Equipo.findByPk(id);
    
    if (!equipo) {
      return res.status(404).json({
        error: 'Equipo no encontrado',
        mensaje: 'No existe un equipo con ese ID'
      });
    }
    
    // Eliminar equipo (físicamente)
    await equipo.destroy();
    
    // Registrar en bitácora
    await Bitacora.create({
      usuario_id: req.usuario.id,
      accion: 'eliminar',
      recurso: 'equipo',
      recurso_id: id,
      ip: req.ip,
      detalles: { descripcion: equipo.descripcion }
    });
    
    res.status(200).json({
      mensaje: 'Equipo eliminado exitosamente'
    });
    
  } catch (error) {
    console.error('Error al eliminar equipo:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudo eliminar el equipo'
    });
  }
};

// Obtener estadísticas de equipos por estado
exports.obtenerEstadisticas = async (req, res) => {
  try {
    const almacen = await Equipo.count({ where: { estado: 'almacen' } });
    const reparacion = await Equipo.count({ where: { estado: 'reparacion' } });
    const alistamiento = await Equipo.count({ where: { estado: 'alistamiento' } });
    const salida = await Equipo.count({ where: { estado: 'salida' } });
    const total = await Equipo.count();
    
    res.status(200).json({
      total,
      por_estado: {
        almacen,
        reparacion,
        alistamiento,
        salida
      }
    });
    
  } catch (error) {
    console.error('Error al obtener estadísticas:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudieron obtener las estadísticas'
    });
  }
};
