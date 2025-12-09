const express = require('express');
const router = express.Router();
const matchingController = require('../controllers/matchingController');

router.get('/pairs', matchingController.getMatchingPairs);
router.get('/remaining', matchingController.getRemainingEntries);

module.exports = router;

