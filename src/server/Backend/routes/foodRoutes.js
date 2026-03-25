const express = require('express');
const router = express.Router();
const foodController = require('../controllers/foodController');

// GET all food logs for a user
router.get('/:userId', foodController.getFoodLogs);

// POST new log or update existing one
router.post('/', foodController.saveFoodLog);

// DELETE a log
router.delete('/:id', foodController.deleteFoodLog);

module.exports = router;
