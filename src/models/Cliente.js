// Modelo Cliente - RF04
// Tabla de clientes que tienen equipos

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Cliente = sequelize.define('Cliente', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  
  // Datos del cliente
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  
  empresa: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  
  telefono: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  
  email: {
    type: DataTypes.STRING(100),
    allowNull: true,
    validate: {
      isEmail: true
    }
  },
  
  direccion: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  
  // Estado del cliente
  activo: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'clientes',
  timestamps: true,
  createdAt: 'fecha_creacion',
  updatedAt: 'fecha_actualizacion'
});

module.exports = Cliente;
