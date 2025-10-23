import express from 'express';
import { AtributosController } from '../controllers/atributosController';
import { validarAtributo } from '../middleware/validacion';

const router = express.Router();
const atributosController = new AtributosController();

// GET /api/atributos - Obtener todos los atributos
router.get('/', atributosController.obtenerTodos);

// GET /api/atributos/:id - Obtener atributo por ID
router.get('/:id', atributosController.obtenerPorId);

// POST /api/atributos - Crear nuevo atributo
router.post('/', validarAtributo, atributosController.crear);

// PUT /api/atributos/:id - Actualizar atributo
router.put('/:id', validarAtributo, atributosController.actualizar);

// DELETE /api/atributos/:id - Eliminar atributo
router.delete('/:id', atributosController.eliminar);

// GET /api/atributos/categoria/:categoria - Obtener atributos por categoría
router.get('/categoria/:categoria', atributosController.obtenerPorCategoria);

// GET /api/atributos/tipo/:tipo - Obtener atributos por tipo
router.get('/tipo/:tipo', atributosController.obtenerPorTipo);

export default router;
