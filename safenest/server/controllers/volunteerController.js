const Volunteer = require('../models/Volunteer');

// Helper to clean paths for web use
const formatPath = (filePath) => {
  if (!filePath) return '';
  // Convert backslashes to forward slashes and remove the full system path prefix
  // This ensures it saves as "uploads/photos/filename.png"
  return filePath.replace(/\\/g, '/').split('server/').pop();
};

// @desc    Register as volunteer
const registerVolunteer = async (req, res) => {
  try {
    const existingVolunteer = await Volunteer.findOne({ user: req.user._id });
    if (existingVolunteer) {
      return res.status(400).json({ message: 'Already registered as volunteer' });
    }

    const { fullName, email, phoneNumber, city, helpAreas } = req.body;
    
    // UPDATED: Format the paths so the frontend can reach them
    const photoPath = formatPath(req.files?.photo?.[0]?.path);
    const aadhaarPath = formatPath(req.files?.aadhaarCard?.[0]?.path);

    if (!city) {
      return res.status(400).json({ message: "City name is required." });
    }

    let parsedSkills = [];
    try {
      parsedSkills = typeof helpAreas === 'string' ? JSON.parse(helpAreas) : helpAreas;
    } catch (e) {
      parsedSkills = helpAreas || [];
    }

    const volunteer = await Volunteer.create({
      user: req.user._id,
      fullName,
      email,
      phoneNumber,
      city,
      helpAreas: parsedSkills,
      photo: photoPath, // Now saved as "uploads/photos/..."
      aadhaarCard: aadhaarPath,
      isAvailable: true
    });

    res.status(201).json({ success: true, volunteer });
  } catch (error) {
    console.error("Backend Error:", error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all available volunteers
const getAllVolunteers = async (req, res) => {
  try {
    // We keep aadhaarCard hidden for privacy
    const volunteers = await Volunteer.find({ isAvailable: true }).select('-aadhaarCard');
    res.json(volunteers);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get volunteer by ID
const getVolunteerById = async (req, res) => {
  try {
    const volunteer = await Volunteer.findById(req.params.id).select('-aadhaarCard');
    if (!volunteer) return res.status(404).json({ message: "Volunteer not found" });
    res.json(volunteer);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Check status
const checkVolunteerStatus = async (req, res) => {
  try {
    const volunteer = await Volunteer.findOne({ user: req.user._id });
    res.json({ isVolunteer: !!volunteer, volunteer });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { 
  registerVolunteer, 
  getAllVolunteers, 
  getVolunteerById, 
  checkVolunteerStatus 
};