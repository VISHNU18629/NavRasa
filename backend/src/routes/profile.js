const express = require('express');
const { getProfile } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/profile
// @desc    Get user profile
// @access  Private
router.get('/profile', protect, getProfile);

module.exports = router;
