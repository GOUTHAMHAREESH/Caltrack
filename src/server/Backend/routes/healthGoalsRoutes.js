const express = require('express');
const router = express.Router();
const healthGoalsController = require('../controllers/healthGoalsController');

// Get user's health goals
router.get('/user/:userId', healthGoalsController.getUserGoals);

// Create new goal
router.post('/', healthGoalsController.createGoal);

// Update goal progress
router.patch('/:goalId', healthGoalsController.updateGoalProgress);

// Delete goal
router.delete('/:goalId', healthGoalsController.deleteGoal);

module.exports = router;