const express = require('express');
const router = express.Router();
const donorController = require('../controllers/donorController');

// Routes
router.get('/search', donorController.searchDonors);
router.post('/', donorController.addDonor);
router.get('/', donorController.getAllDonors);
router.get('/:id', donorController.getDonorById);
router.put('/:id', donorController.updateDonor);
router.delete('/:id', donorController.deleteDonor);


    
module.exports = router;
