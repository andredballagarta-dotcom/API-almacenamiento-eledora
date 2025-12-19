// Rutas de autenticación - RF01

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { verificarToken } = require('../middlewares/authMiddleware');

// POST /api/auth/login - Iniciar sesión
router.post('/login', authController.login);

// POST /api/auth/logout - Cerrar sesión (requiere token)
router.post('/logout', verificarToken, authController.logout);

// GET /api/auth/me - Obtener usuario actual (requiere token)
router.get('/me', verificarToken, authController.getUsuarioActual);

module.exports = router;
