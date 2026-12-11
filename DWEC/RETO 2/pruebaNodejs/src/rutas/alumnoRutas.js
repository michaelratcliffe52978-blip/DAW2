const express = require('express');
const router = express.Router();
const controller = require('../controlador/alumnoController');

router.get('/', controller.listar);
router.get('/:id', controller.obtenerUno);
router.post('/', controller.crear);
router.put('/:id', controller.modificar);
router.delete('/:id', controller.borrar);

module.exports = router;