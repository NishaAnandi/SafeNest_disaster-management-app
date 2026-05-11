const mongoose = require('mongoose');

const volunteerSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  fullName: {
    type: String,
    required: true
  },
  phoneNumber: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  photo: {
    type: String,
    required: true
  },
  aadhaarCard: {
    type: String,
    required: true
  },
  helpAreas: [{
    type: String,
    enum: ['Medical Aid', 'Search & Rescue', 'Food Distribution', 'Shelter Management', 'Transportation', 'Communication', 'Counseling', 'Other']
  }],
  city: {
    type: String,
    required: true
  },
  availability: {
    type: String,
    enum: ['Full Time', 'Part Time', 'Weekends Only', 'On Call'],
    default: 'On Call'
  },
  experience: {
    type: String,
    default: 'None'
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Volunteer', volunteerSchema);
