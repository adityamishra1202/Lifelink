const express = require('express');
const router = express.Router();
const receiverController = require('../controllers/receiverController');

// Routes
router.get('/search', receiverController.searchReceivers);
router.post('/', receiverController.addReceiver);
router.get('/', receiverController.getAllReceivers);
router.get('/:id', receiverController.getReceiverById);
router.put('/:id', receiverController.updateReceiver);
router.delete('/:id', receiverController.deleteReceiver);

module.exports = router;

