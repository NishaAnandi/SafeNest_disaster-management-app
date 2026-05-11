const Resource = require('../models/Resource');

// @desc    Create resource request
// @route   POST /api/resources
// @access  Private
const createResourceRequest = async (req, res) => {
  try {
    const resource = await Resource.create({
      ...req.body,
      requestedBy: req.user._id
    });
    res.status(201).json(resource);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all resource requests
// @route   GET /api/resources
// @access  Private
const getAllResources = async (req, res) => {
  try {
    const resources = await Resource.find({ status: { $ne: 'Cancelled' } })
      .populate('requestedBy', 'username')
      .sort({ createdAt: -1 });
    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Fulfill resource request
// @route   PUT /api/resources/:id/fulfill
// @access  Private
const fulfillResource = async (req, res) => {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      { status: 'In Progress', fulfilledBy: req.user._id },
      { new: true }
    );
    res.json(resource);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get user's resource requests
// @route   GET /api/resources/my-requests
// @access  Private
const getMyRequests = async (req, res) => {
  try {
    const resources = await Resource.find({ requestedBy: req.user._id })
      .sort({ createdAt: -1 });
    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { createResourceRequest, getAllResources, fulfillResource, getMyRequests };
