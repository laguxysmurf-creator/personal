const express = require('express');
const router = express.Router();
const controller = require('../controllers/plato.controller');
//se agrega un controlador para las reposiciones de un plato
const reposicionController = require('../controllers/reposicion.controller');

router.post('/', controller.crear);
router.get('/', controller.listar);
router.get('/:id/reposiciones', reposicionController.listarPorPlato);
router.get('/:id', controller.obtenerPorId);
router.put('/:id', controller.actualizar);
router.delete('/:id', controller.eliminar);

module.exports = router;