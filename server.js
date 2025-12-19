// Punto de entrada del servidor
// Autor: Michael Steven Ramirez Herrera - Ficha 2977494
// Evidencia: GA7-220501096-AA5-EV03 - Sistema Eleodora

require('dotenv').config();
const app = require('./src/app');
const { testConnection, syncDatabase } = require('./src/config/database');
const { Usuario } = require('./src/models');

const PORT = process.env.PORT || 3000;

// Función para crear usuario administrador por defecto
const crearAdminDefault = async () => {
  try {
    // Verificar si ya existe un admin
    const adminExiste = await Usuario.findOne({
      where: { usuario: 'admin' }
    });
    
    if (!adminExiste) {
      await Usuario.create({
        usuario: 'admin',
        contraseña: 'admin123',
        nombre_completo: 'Administrador del Sistema',
        email: 'admin@eleodora.com',
        rol: 'Administrador'
      });
      console.log('✅ Usuario administrador creado');
      console.log('   Usuario: admin');
      console.log('   Contraseña: admin123');
      console.log('   ⚠️  Cambiar contraseña en producción');
    }
  } catch (error) {
    console.error('Error al crear admin:', error.message);
  }
};

// Iniciar servidor
const iniciarServidor = async () => {
  try {
    console.log('');
    console.log(' INICIANDO SISTEMA ELEODORA - API REST');
    
    
    // Probar conexión a BD
    await testConnection();
    
    // Sincronizar modelos
    await syncDatabase();
    
    // Crear usuario admin por defecto
    await crearAdminDefault();
    
    // Iniciar servidor HTTP
    app.listen(PORT, () => {
      console.log('');
      console.log(' SERVIDOR INICIADO CORRECTAMENTE');
      console.log(` Puerto: ${PORT}`);
      console.log(` URL: http://localhost:${PORT}`);
      console.log('');
      console.log('  ENDPOINTS DISPONIBLES:');
      console.log('   POST   /api/auth/login');
      console.log('   GET    /api/usuarios');
      console.log('   POST   /api/usuarios');
      console.log('   GET    /api/clientes');
      console.log('   POST   /api/clientes');
      console.log('   GET    /api/equipos');
      console.log('   POST   /api/equipos');
      console.log('   PATCH  /api/equipos/:id/estado');
      console.log('   GET    /api/bitacoras');
      console.log('');
      console.log('');
    });
    
  } catch (error) {
    console.error('❌ Error al iniciar servidor:', error);
    process.exit(1);
  }
};

// Iniciar
iniciarServidor();
