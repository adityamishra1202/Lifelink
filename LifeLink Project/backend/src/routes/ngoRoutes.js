const express = require('express');
const router = express.Router();
const ngoController = require('../controllers/ngoController');

// Routes
router.get('/region', ngoController.getNGOsByRegion);
router.post('/', ngoController.addNGO);
router.get('/', ngoController.getAllNGOs);
router.get('/:id', ngoController.getNGOById);
router.put('/:id', ngoController.updateNGO);
router.delete('/:id', ngoController.deleteNGO);

module.exports = router;

