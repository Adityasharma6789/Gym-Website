const User = require('../models/User');
const Trainer = require('../models/Trainer');
const { getDbMode } = require('../config/db');
const { jsonDb } = require('../config/dbStore');

// Helper to populate user details in fallback mode
const populateUserFallback = (user) => {
  if (!user) return null;
  
  // Clone to avoid mutation side effects
  const populated = { ...user };
  
  if (populated.membership) {
    populated.membership = jsonDb.findById('memberships', populated.membership);
  }
  
  if (populated.assignedTrainer) {
    populated.assignedTrainer = jsonDb.findById('trainers', populated.assignedTrainer);
  }
  
  return populated;
};

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getProfile = async (req, res, next) => {
  try {
    let user;

    if (getDbMode()) {
      const rawUser = jsonDb.findById('users', req.user._id);
      user = populateUserFallback(rawUser);
    } else {
      user = await User.findById(req.user._id)
        .populate('membership')
        .populate('assignedTrainer');
    }

    if (user) {
      res.json({
        success: true,
        data: user,
      });
    } else {
      res.status(404);
      throw new Error('User not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res, next) => {
  try {
    let populatedUser;

    const { name, fitnessGoal, currentWeight, targetWeight } = req.body;

    if (getDbMode()) {
      const updatedRaw = jsonDb.findByIdAndUpdate('users', req.user._id, {
        name: name !== undefined ? name : undefined,
        fitnessGoal: fitnessGoal !== undefined ? fitnessGoal : undefined,
        currentWeight: currentWeight !== undefined ? Number(currentWeight) : undefined,
        targetWeight: targetWeight !== undefined ? Number(targetWeight) : undefined,
      });
      populatedUser = populateUserFallback(updatedRaw);
    } else {
      const user = await User.findById(req.user._id);
      if (user) {
        user.name = name || user.name;
        user.fitnessGoal = fitnessGoal || user.fitnessGoal;
        user.currentWeight = currentWeight !== undefined ? currentWeight : user.currentWeight;
        user.targetWeight = targetWeight !== undefined ? targetWeight : user.targetWeight;

        const updatedUser = await user.save();
        populatedUser = await User.findById(updatedUser._id)
          .populate('membership')
          .populate('assignedTrainer');
      }
    }

    if (populatedUser) {
      res.json({
        success: true,
        data: populatedUser,
      });
    } else {
      res.status(404);
      throw new Error('User not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Book / Assign trainer
// @route   POST /api/users/book-trainer
// @access  Private
const bookTrainer = async (req, res, next) => {
  try {
    const { trainerId } = req.body;

    if (!trainerId) {
      res.status(400);
      throw new Error('Trainer ID is required');
    }

    let trainer;
    if (getDbMode()) {
      trainer = jsonDb.findById('trainers', trainerId);
    } else {
      trainer = await Trainer.findById(trainerId);
    }

    if (!trainer) {
      res.status(404);
      throw new Error('Trainer not found');
    }

    let updatedUser;
    if (getDbMode()) {
      const rawUser = jsonDb.findByIdAndUpdate('users', req.user._id, { assignedTrainer: trainerId });
      updatedUser = populateUserFallback(rawUser);
    } else {
      const user = await User.findById(req.user._id);
      if (user) {
        user.assignedTrainer = trainerId;
        await user.save();
        updatedUser = await User.findById(req.user._id)
          .populate('membership')
          .populate('assignedTrainer');
      }
    }

    res.json({
      success: true,
      message: `Successfully booked trainer ${trainer.name}`,
      data: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all trainers
// @route   GET /api/users/trainers
// @access  Public
const getTrainers = async (req, res, next) => {
  try {
    let trainers;
    if (getDbMode()) {
      trainers = jsonDb.find('trainers');
    } else {
      trainers = await Trainer.find({});
    }
    res.json({
      success: true,
      data: trainers,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfile,
  updateProfile,
  bookTrainer,
  getTrainers,
};
