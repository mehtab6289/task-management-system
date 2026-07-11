// routes/authRoutes.js
// Purpose: Maps URLs to controller functions. Keeps routing separate from logic.

const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getProfile); // 'protect' runs first, then getProfile

module.exports = router;
