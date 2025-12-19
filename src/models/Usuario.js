// Modelo Usuario - RF01, RF03, RF08
// Tabla de usuarios del sistema con roles y permisos

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const bcrypt = require('bcryptjs');

const Usuario = sequelize.define('Usuario', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  
  // Credenciales de acceso
  usuario: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  
  contraseña: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  
  // Datos personales
  nombre_completo: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  
  // Rol del usuario: Administrador, Recepcionista, Almacenista, Técnico
  rol: {
    type: DataTypes.ENUM('Administrador', 'Recepcionista', 'Almacenista', 'Técnico'),
    allowNull: false,
    defaultValue: 'Almacenista'
  },
  
  // Estado del usuario
  activo: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  
  // Último acceso al sistema
  ultimo_acceso: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'usuarios',
  timestamps: true,
  createdAt: 'fecha_creacion',
  updatedAt: 'fecha_actualizacion',
  
  // Hooks: funciones que se ejecutan automáticamente
  hooks: {
    // Antes de crear: encriptar contraseña
    beforeCreate: async (usuario) => {
      if (usuario.contraseña) {
        const salt = await bcrypt.genSalt(10);
        usuario.contraseña = await bcrypt.hash(usuario.contraseña, salt);
      }
    },
    
    // Antes de actualizar: encriptar si cambió la contraseña
    beforeUpdate: async (usuario) => {
      if (usuario.changed('contraseña')) {
        const salt = await bcrypt.genSalt(10);
        usuario.contraseña = await bcrypt.hash(usuario.contraseña, salt);
      }
    }
  }
});

// Método para validar contraseña
Usuario.prototype.validarContraseña = async function(contraseña) {
  return await bcrypt.compare(contraseña, this.contraseña);
};

// No mostrar contraseña en las respuestas JSON
Usuario.prototype.toJSON = function() {
  const values = Object.assign({}, this.get());
  delete values.contraseña;
  return values;
};

module.exports = Usuario;
