// Modelo Equipo - RF02, RF05
// Tabla de equipos con sus características técnicas

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Equipo = sequelize.define('Equipo', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  
  // Descripción general
  descripcion: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  
  // Características técnicas del equipo
  procesador: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  
  ram: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: 'RAM en GB'
  },
  
  ssd: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: 'SSD en GB'
  },
  
  tipo_pantalla: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  
  pulgadas: {
    type: DataTypes.DECIMAL(4, 2),
    allowNull: true
  },
  
  // Estado del equipo: almacen, reparacion, alistamiento, salida
  estado: {
    type: DataTypes.ENUM('almacen', 'reparacion', 'alistamiento', 'salida'),
    defaultValue: 'almacen'
  },
  
  // Ubicación física del equipo
  ubicacion: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  
  // Notas adicionales
  notas: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  
  // Cliente dueño del equipo
  cliente_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'clientes',
      key: 'id'
    }
  },
  
  // Fechas importantes
  fecha_ingreso: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  
  fecha_ultimo_mantenimiento: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'equipos',
  timestamps: true,
  createdAt: 'fecha_creacion',
  updatedAt: 'fecha_actualizacion'
});

module.exports = Equipo;
