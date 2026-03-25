const express = require('express');
const router = express.Router();
const {
  getDailyProgress,
  logProgress
} = require('../controllers/dailyProgressController');

// GET /api/daily-progress/user/:userId?date=YYYY-MM-DD
router.get('/user/:userId', getDailyProgress);

// POST /api/daily-progress/log
router.post('/log', logProgress);

module.exports = router;
