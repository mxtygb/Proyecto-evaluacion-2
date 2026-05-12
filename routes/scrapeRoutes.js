const express = require('express');
const router = express.Router();
const Ctrl = require('../controllers/catalogoController');

router.get('/stats', Ctrl.verStats);
router.post('/importar', Ctrl.importarCatalogo);
router.get('/buscar', Ctrl.buscarProductos);

module.exports = router;