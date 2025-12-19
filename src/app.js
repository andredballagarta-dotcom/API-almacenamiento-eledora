// Configuración principal de Express
// Autor: Michael Steven Ramirez Herrera - Ficha 2977494
// Evidencia: GA7-220501096-AA5-EV03

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

// Importar rutas
const authRoutes = require('./routes/authRoutes');
const usuariosRoutes = require('./routes/usuariosRoutes');
const clientesRoutes = require('./routes/clientesRoutes');
const equiposRoutes = require('./routes/equiposRoutes');
const bitacorasRoutes = require('./routes/bitacorasRoutes');

// Crear aplicación Express
const app = express();

// Middlewares globales
app.use(cors()); // Permitir peticiones desde cualquier origen
app.use(bodyParser.json()); // Parsear JSON en el body
app.use(bodyParser.urlencoded({ extended: true }));

// Ruta raíz - Información de la API
app.get('/', (req, res) => {
  res.json({
    nombre: 'Sistema Eleodora - API REST',
    version: '1.0.0',
    descripcion: 'API para gestión de almacén de equipos',
    autor: 'Michael Steven Ramirez Herrera',
    ficha: '2977494',
    evidencia: 'GA7-220501096-AA5-EV03',
    endpoints: {
      autenticacion: '/api/auth',
      usuarios: '/api/usuarios',
      clientes: '/api/clientes',
      equipos: '/api/equipos',
      bitacoras: '/api/bitacoras'
    },
    documentacion: 'Consultar README.md para más información'
  });
});

// Registrar rutas
app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/equipos', equiposRoutes);
app.use('/api/bitacoras', bitacorasRoutes);

// Middleware para rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    mensaje: 'El endpoint solicitado no existe',
    rutas_disponibles: [
      'POST /api/auth/login',
      'POST /api/auth/logout',
      'GET /api/usuarios',
      'POST /api/usuarios',
      'GET /api/clientes',
      'POST /api/clientes',
      'GET /api/equipos',
      'POST /api/equipos',
      'PATCH /api/equipos/:id/estado',
      'GET /api/bitacoras'
    ]
  });
});

// Middleware de manejo de errores
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Error interno del servidor',
    mensaje: err.message
  });
});

module.exports = app;
