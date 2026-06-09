const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { getDbMode } = require('../config/db');
const { jsonDb } = require('../config/dbStore');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'secret123', {
    expiresIn: '30d',
  });
};

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      res.status(400);
      throw new Error('Please enter all fields');
    }

    let userExists;
    if (getDbMode()) {
      userExists = jsonDb.findOne('users', { email });
    } else {
      userExists = await User.findOne({ email });
    }

    if (userExists) {
      res.status(400);
      throw new Error('User already exists');
    }

    let user;
    if (getDbMode()) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      user = jsonDb.create('users', {
        name,
        email,
        password: hashedPassword,
        role: 'user',
        membership: null,
        assignedTrainer: null,
        fitnessGoal: 'Get Fit',
        currentWeight: 0,
        targetWeight: 0,
      });
    } else {
      user = await User.create({
        name,
        email,
        password,
      });
    }

    if (user) {
      res.status(201).json({
        success: true,
        data: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role || 'user',
          token: generateToken(user._id),
        },
      });
    } else {
      res.status(400);
      throw new Error('Invalid user data');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error('Please include email and password');
    }

    let user;
    let isMatch = false;

    if (getDbMode()) {
      user = jsonDb.findOne('users', { email });
      if (user) {
        isMatch = await bcrypt.compare(password, user.password);
      }
    } else {
      user = await User.findOne({ email }).select('+password');
      if (user) {
        isMatch = await user.matchPassword(password);
      }
    }

    if (user && isMatch) {
      res.json({
        success: true,
        data: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role || 'user',
          token: generateToken(user._id),
        },
      });
    } else {
      res.status(401);
      throw new Error('Invalid credentials');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser,
};
