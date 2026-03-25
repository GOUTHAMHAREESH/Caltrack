const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// Debug middleware for admin routes
router.use((req, res, next) => {
  console.log('Admin route accessed:', {
    timestamp: new Date().toISOString(),
    method: req.method,
    path: req.path,
    query: req.query,
    headers: req.headers
  });
  next();
});

router.get('/system-stats', async (req, res) => {
  console.log('Entering /system-stats route handler');
  try {
    await adminController.getSystemStats(req, res);
  } catch (error) {
    console.error('Error in system-stats route:', error);
    res.status(500).json({
      status: 'error',
      message: error.message || 'Internal server error'
    });
  }
});

router.get('/popular-foods', adminController.getPopularFoods);
router.get('/popular-exercises', adminController.getPopularExercises);
router.get('/daily-activity', adminController.getDailyActivity);
router.get('/calorie-distribution', adminController.getCalorieDistribution);

module.exports = router;
