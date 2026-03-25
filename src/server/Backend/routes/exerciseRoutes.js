const express = require('express');
const router = express.Router();
const exerciseController = require('../controllers/exerciseController');

router.post('/add', exerciseController.addExercise);
router.delete('/:id', exerciseController.deleteExercise);
router.get('/user/:userId/history', exerciseController.getExerciseHistory);


module.exports = router;
