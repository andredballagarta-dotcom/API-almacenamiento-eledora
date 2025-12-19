// Índice de modelos
// Define las relaciones entre las tablas

const Usuario = require('./Usuario');
const Cliente = require('./Cliente');
const Equipo = require('./Equipo');
const Bitacora = require('./Bitacora');

// Relación: Un cliente tiene muchos equipos
Cliente.hasMany(Equipo, {
  foreignKey: 'cliente_id',
  as: 'equipos'
});

Equipo.belongsTo(Cliente, {
  foreignKey: 'cliente_id',
  as: 'cliente'
});

// Relación: Un usuario tiene muchas bitácoras
Usuario.hasMany(Bitacora, {
  foreignKey: 'usuario_id',
  as: 'bitacoras'
});

Bitacora.belongsTo(Usuario, {
  foreignKey: 'usuario_id',
  as: 'usuario'
});

module.exports = {
  Usuario,
  Cliente,
  Equipo,
  Bitacora
};
