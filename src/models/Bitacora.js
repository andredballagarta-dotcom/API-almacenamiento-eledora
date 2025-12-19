// Modelo Bitácora - RF07
// Registra todas las acciones de los usuarios

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Bitacora = sequelize.define('Bitacora', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  
  // Usuario que realizó la acción
  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'usuarios',
      key: 'id'
    }
  },
  
  // Tipo de acción: crear, actualizar, eliminar, login, logout, cambio_estado
  accion: {
    type: DataTypes.ENUM('crear', 'actualizar', 'eliminar', 'login', 'logout', 'cambio_estado'),
    allowNull: false
  },
  
  // Recurso afectado: equipo, cliente, usuario
  recurso: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  
  // ID del recurso afectado
  recurso_id: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  
  // Detalles adicionales en JSON
  detalles: {
    type: DataTypes.JSON,
    allowNull: true
  },
  
  // Información técnica
  ip: {
    type: DataTypes.STRING(45),
    allowNull: true
  }
}, {
  tableName: 'bitacoras',
  timestamps: true,
  createdAt: 'fecha_creacion',
  updatedAt: false // Las bitácoras no se actualizan
});

module.exports = Bitacora;
