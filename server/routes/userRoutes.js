const express = require('express');
const { getProfile, updateProfile, bookTrainer, getTrainers } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Public route to get trainers list
router.get('/trainers', getTrainers);

// Protected user profile routes
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.post('/book-trainer', protect, bookTrainer);

module.exports = router;
