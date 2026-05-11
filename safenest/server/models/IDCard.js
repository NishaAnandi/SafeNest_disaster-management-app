const mongoose = require('mongoose');

const idCardSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  phoneNumber: {
    type: String,
    required: true
  },
  emergencyContact: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  height: {
    type: Number,
    required: true
  },
  weight: {
    type: Number,
    required: true
  },
  bloodGroup: {
    type: String,
    required: true,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
  },
  medicalConditions: {
    type: String,
    default: 'None'
  },
  allergies: {
    type: String,
    default: 'None'
  },
  cardNumber: {
    type: String,
    unique: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

/**
 * FIXED MIDDLEWARE
 * Using 'async function' allows us to remove 'next' entirely.
 * This prevents the 'next is not a function' error.
 */
idCardSchema.pre('save', async function () {
  if (!this.cardNumber) {
    // Generates a cleaner, professional ID format: SN-2026-XXXXX
    const year = new Date().getFullYear();
    const randomSuffix = Math.random().toString(36).substring(2, 7).toUpperCase();
    this.cardNumber = `SN-${year}-${randomSuffix}`;
  }
  // With async functions in Mongoose pre-hooks, you don't need to call next()
});

module.exports = mongoose.model('IDCard', idCardSchema);