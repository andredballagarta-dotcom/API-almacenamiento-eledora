// Rutas de bitácoras - RF07

const express = require('express');
const router = express.Router();
const bitacorasController = require('../controllers/bitacorasController');
const { verificarToken, verificarAdmin } = require('../middlewares/authMiddleware');

// Todas las rutas requieren autenticación y ser admin
router.use(verificarToken);
router.use(verificarAdmin);

// GET /api/bitacoras - Listar bitácoras
router.get('/', bitacorasController.listarBitacoras);

// GET /api/bitacoras/usuario/:id - Bitácoras de un usuario
router.get('/usuario/:id', bitacorasController.obtenerBitacorasUsuario);

// GET /api/bitacoras/:recurso/:id - Bitácoras de un recurso
router.get('/:recurso/:id', bitacorasController.obtenerBitacorasRecurso);

module.exports = router;
