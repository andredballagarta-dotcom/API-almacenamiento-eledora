// Rutas de clientes - RF04

const express = require('express');
const router = express.Router();
const clientesController = require('../controllers/clientesController');
const { verificarToken } = require('../middlewares/authMiddleware');

// Todas las rutas requieren autenticación
router.use(verificarToken);

// GET /api/clientes - Listar clientes
router.get('/', clientesController.listarClientes);

// GET /api/clientes/:id - Obtener cliente por ID
router.get('/:id', clientesController.obtenerCliente);

// POST /api/clientes - Crear cliente
router.post('/', clientesController.crearCliente);

// PUT /api/clientes/:id - Actualizar cliente
router.put('/:id', clientesController.actualizarCliente);

// DELETE /api/clientes/:id - Eliminar cliente
router.delete('/:id', clientesController.eliminarCliente);

module.exports = router;
