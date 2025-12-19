// Controlador de Bitácoras - RF07
// Consulta de bitácoras del sistema

const { Bitacora, Usuario } = require('../models');

// Listar todas las bitácoras
exports.listarBitacoras = async (req, res) => {
  try {
    const { usuario_id, accion, recurso, fecha_inicio, fecha_fin } = req.query;
    
    // Construir filtros
    const where = {};
    
    if (usuario_id) where.usuario_id = usuario_id;
    if (accion) where.accion = accion;
    if (recurso) where.recurso = recurso;
    
    // Filtro por rango de fechas
    if (fecha_inicio && fecha_fin) {
      where.fecha_creacion = {
        [Op.between]: [new Date(fecha_inicio), new Date(fecha_fin)]
      };
    }
    
    const bitacoras = await Bitacora.findAll({
      where,
      include: [{
        model: Usuario,
        as: 'usuario',
        attributes: ['id', 'usuario', 'nombre_completo', 'rol']
      }],
      order: [['fecha_creacion', 'DESC']],
      limit: 100 // Limitar a 100 registros más recientes
    });
    
    res.status(200).json({
      total: bitacoras.length,
      bitacoras
    });
    
  } catch (error) {
    console.error('Error al listar bitácoras:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudieron obtener las bitácoras'
    });
  }
};

// Obtener bitácoras de un usuario específico
exports.obtenerBitacorasUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    
    const bitacoras = await Bitacora.findAll({
      where: { usuario_id: id },
      include: [{
        model: Usuario,
        as: 'usuario',
        attributes: ['id', 'usuario', 'nombre_completo']
      }],
      order: [['fecha_creacion', 'DESC']],
      limit: 50
    });
    
    res.status(200).json({
      total: bitacoras.length,
      bitacoras
    });
    
  } catch (error) {
    console.error('Error al obtener bitácoras:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudieron obtener las bitácoras del usuario'
    });
  }
};

// Obtener bitácoras de un recurso específico
exports.obtenerBitacorasRecurso = async (req, res) => {
  try {
    const { recurso, id } = req.params;
    
    const bitacoras = await Bitacora.findAll({
      where: {
        recurso,
        recurso_id: id
      },
      include: [{
        model: Usuario,
        as: 'usuario',
        attributes: ['id', 'usuario', 'nombre_completo']
      }],
      order: [['fecha_creacion', 'DESC']]
    });
    
    res.status(200).json({
      total: bitacoras.length,
      bitacoras
    });
    
  } catch (error) {
    console.error('Error al obtener bitácoras:', error);
    res.status(500).json({
      error: 'Error del servidor',
      mensaje: 'No se pudieron obtener las bitácoras del recurso'
    });
  }
};
