const express = require('express');
const { createMembership, getMembershipStatus } = require('../controllers/membershipController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/subscribe', protect, createMembership);
router.get('/status', protect, getMembershipStatus);

module.exports = router;
