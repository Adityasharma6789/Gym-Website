const mongoose = require('mongoose');

const trainerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  specialization: {
    type: String,
    required: true,
  },
  experience: {
    type: Number, // Years
    required: true,
  },
  image: {
    type: String, // Path or URL to trainer's photo
    required: true,
  },
  rating: {
    type: Number,
    default: 4.8,
  },
  socialLinks: {
    instagram: String,
    twitter: String,
    facebook: String,
  },
  bio: {
    type: String,
    default: 'Certified professional trainer dedicated to helping clients achieve their goals.',
  },
});

module.exports = mongoose.model('Trainer', trainerSchema);
