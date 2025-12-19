// Rutas de usuarios - RF03, RF08

const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuariosController');
const { verificarToken, verificarAdmin } = require('../middlewares/authMiddleware');

// Todas las rutas requieren autenticación
router.use(verificarToken);

// GET /api/usuarios - Listar usuarios
router.get('/', usuariosController.listarUsuarios);

// GET /api/usuarios/:id - Obtener usuario por ID
router.get('/:id', usuariosController.obtenerUsuario);

// POST /api/usuarios - Crear usuario (solo admin)
router.post('/', verificarAdmin, usuariosController.crearUsuario);

// PUT /api/usuarios/:id - Actualizar usuario (solo admin)
router.put('/:id', verificarAdmin, usuariosController.actualizarUsuario);

// DELETE /api/usuarios/:id - Eliminar usuario (solo admin)
router.delete('/:id', verificarAdmin, usuariosController.eliminarUsuario);

module.exports = router;
