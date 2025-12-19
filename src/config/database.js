// Configuración de la conexión a MySQL
// Autor: Michael Steven Ramirez Herrera - Ficha 2977494
// Evidencia: GA7-220501096-AA5-EV03

const { Sequelize } = require('sequelize');
require('dotenv').config();

// Crear conexión a MySQL usando Sequelize
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    
    // Configuración de conexiones
    pool: {
      max: 10,      // Máximo 10 conexiones
      min: 0,       // Mínimo 0 conexiones
      acquire: 30000,
      idle: 10000
    },
    
    // Mostrar queries SQL solo en desarrollo
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    
    // Zona horaria Colombia
    timezone: '-05:00'
  }
);

// Función para probar la conexión
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conectado a MySQL');
    console.log('📊 Base de datos:', process.env.DB_NAME);
  } catch (error) {
    console.error('❌ Error de conexión:', error.message);
    process.exit(1);
  }
};

// Función para sincronizar modelos con la BD
const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log('✅ Tablas sincronizadas');
  } catch (error) {
    console.error('❌ Error al sincronizar:', error.message);
  }
};

module.exports = {
  sequelize,
  testConnection,
  syncDatabase
};
