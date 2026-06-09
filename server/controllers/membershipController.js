const Membership = require('../models/Membership');
const User = require('../models/User');
const { getDbMode } = require('../config/db');
const { jsonDb } = require('../config/dbStore');

// @desc    Subscribe to / Create membership
// @route   POST /api/membership/subscribe
// @access  Private
const createMembership = async (req, res, next) => {
  try {
    const { planName, price, billingPeriod } = req.body;

    if (!planName || !price || !billingPeriod) {
      res.status(400);
      throw new Error('Please provide planName, price, and billingPeriod');
    }

    // Determine end date
    const startDate = new Date();
    const endDate = new Date();
    if (billingPeriod === 'Monthly') {
      endDate.setDate(startDate.getDate() + 30);
    } else if (billingPeriod === 'Yearly') {
      endDate.setDate(startDate.getDate() + 365);
    } else {
      res.status(400);
      throw new Error('Invalid billing period');
    }

    let membership;

    if (getDbMode()) {
      const user = jsonDb.findById('users', req.user._id);
      if (!user) {
        res.status(404);
        throw new Error('User not found');
      }

      // Check if user already has an active membership and cancel/deactivate it
      if (user.membership) {
        jsonDb.findByIdAndUpdate('memberships', user.membership, { status: 'cancelled' });
      }

      // Create new membership record in JSON db
      membership = jsonDb.create('memberships', {
        user: req.user._id,
        planName,
        price,
        billingPeriod,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        status: 'active',
      });

      // Update user's membership field in JSON db
      jsonDb.findByIdAndUpdate('users', req.user._id, { membership: membership._id });
    } else {
      const user = await User.findById(req.user._id);
      if (!user) {
        res.status(404);
        throw new Error('User not found');
      }

      // Check if user already has an active membership and cancel/deactivate it
      if (user.membership) {
        await Membership.findByIdAndUpdate(user.membership, { status: 'cancelled' });
      }

      // Create new membership record
      membership = await Membership.create({
        user: req.user._id,
        planName,
        price,
        billingPeriod,
        startDate,
        endDate,
        status: 'active',
      });

      // Update user's membership field
      user.membership = membership._id;
      await user.save();
    }

    res.status(201).json({
      success: true,
      message: `Successfully subscribed to the ${planName} Plan`,
      data: membership,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's membership details
// @route   GET /api/membership/status
// @access  Private
const getMembershipStatus = async (req, res, next) => {
  try {
    let membership;
    if (getDbMode()) {
      membership = jsonDb.findOne('memberships', { user: req.user._id, status: 'active' });
    } else {
      membership = await Membership.findOne({ user: req.user._id, status: 'active' });
    }

    res.json({
      success: true,
      data: membership,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createMembership,
  getMembershipStatus,
};
