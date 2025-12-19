// Rutas de equipos - RF02, RF05

const express = require('express');
const router = express.Router();
const equiposController = require('../controllers/equiposController');
const { verificarToken } = require('../middlewares/authMiddleware');

// Todas las rutas requieren autenticación
router.use(verificarToken);

// GET /api/equipos - Listar equipos
router.get('/', equiposController.listarEquipos);

// GET /api/equipos/estadisticas - Obtener estadísticas
router.get('/estadisticas', equiposController.obtenerEstadisticas);

// GET /api/equipos/:id - Obtener equipo por ID
router.get('/:id', equiposController.obtenerEquipo);

// POST /api/equipos - Crear equipo
router.post('/', equiposController.crearEquipo);

// PUT /api/equipos/:id - Actualizar equipo
router.put('/:id', equiposController.actualizarEquipo);

// PATCH /api/equipos/:id/estado - Cambiar estado de equipo
router.patch('/:id/estado', equiposController.cambiarEstado);

// DELETE /api/equipos/:id - Eliminar equipo
router.delete('/:id', equiposController.eliminarEquipo);

module.exports = router;
