import express from 'express';
import { ValidacionController } from '../controllers/validacionController';

const router = express.Router();
const validacionController = new ValidacionController();

// POST /api/validacion/validar - Validar un atributo
router.post('/validar', validacionController.validarAtributo);

// GET /api/validacion/reglas/:atributoId - Obtener reglas de validación
router.get('/reglas/:atributoId', validacionController.obtenerReglas);

// POST /api/validacion/reglas - Crear nueva regla de validación
router.post('/reglas', validacionController.crearRegla);

// PUT /api/validacion/reglas/:id - Actualizar regla de validación
router.put('/reglas/:id', validacionController.actualizarRegla);

// DELETE /api/validacion/reglas/:id - Eliminar regla de validación
router.delete('/reglas/:id', validacionController.eliminarRegla);

// POST /api/validacion/batch - Validar múltiples atributos
router.post('/batch', validacionController.validarBatch);

export default router;
