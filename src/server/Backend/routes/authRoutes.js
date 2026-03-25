const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');

// Route for registering user
router.post('/register', registerUser);

// Route for logging in user
router.post('/login', loginUser);

module.exports = router;
