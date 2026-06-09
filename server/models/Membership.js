const mongoose = require('mongoose');

const membershipSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  planName: {
    type: String,
    required: true,
    enum: ['Basic', 'Pro', 'Elite'],
  },
  price: {
    type: Number,
    required: true,
  },
  billingPeriod: {
    type: String,
    required: true,
    enum: ['Monthly', 'Yearly'],
  },
  startDate: {
    type: Date,
    default: Date.now,
  },
  endDate: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    required: true,
    enum: ['active', 'expired', 'cancelled'],
    default: 'active',
  },
});

module.exports = mongoose.model('Membership', membershipSchema);
