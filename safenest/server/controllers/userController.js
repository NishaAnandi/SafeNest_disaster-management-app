const IDCard = require('../models/IDCard');

// @desc    Create ID Card
// @route   POST /api/users/idcard
// @access  Private
const createIDCard = async (req, res) => {
  try {
    const existingCard = await IDCard.findOne({ user: req.user._id });
    if (existingCard) {
      return res.status(400).json({ message: 'ID Card already exists for this user' });
    }

    const idCard = await IDCard.create({
      user: req.user._id,
      ...req.body
    });

    res.status(201).json(idCard);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get user's ID Card
// @route   GET /api/users/idcard
// @access  Private
const getIDCard = async (req, res) => {
  try {
    const idCard = await IDCard.findOne({ user: req.user._id });
    if (idCard) {
      res.json(idCard);
    } else {
      res.status(404).json({ message: 'ID Card not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update ID Card
// @route   PUT /api/users/idcard
// @access  Private
const updateIDCard = async (req, res) => {
  try {
    const idCard = await IDCard.findOneAndUpdate(
      { user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (idCard) {
      res.json(idCard);
    } else {
      res.status(404).json({ message: 'ID Card not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { createIDCard, getIDCard, updateIDCard };
