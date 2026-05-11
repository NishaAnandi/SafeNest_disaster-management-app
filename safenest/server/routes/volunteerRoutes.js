const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { 
  registerVolunteer, 
  getAllVolunteers, 
  getVolunteerById,
  checkVolunteerStatus 
} = require('../controllers/volunteerController');
const { protect } = require('../middleware/authMiddleware');

// Define Absolute Paths to ensure files land in the correct subfolders
const UPLOAD_BASE = path.join(__dirname, '..', 'uploads');
const PHOTOS_DIR = path.join(UPLOAD_BASE, 'photos');
const AADHAAR_DIR = path.join(UPLOAD_BASE, 'aadhaar');

// Ensure directories exist on start/request
[UPLOAD_BASE, PHOTOS_DIR, AADHAAR_DIR].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let dest = UPLOAD_BASE;
    
    // CRITICAL: Ensure fieldname matches exactly what is sent from Frontend FormData
    if (file.fieldname === 'photo') {
      dest = PHOTOS_DIR;
    } else if (file.fieldname === 'aadhaarCard') {
      dest = AADHAAR_DIR;
    }
    
    cb(null, dest);
  },
  filename: function (req, file, cb) {
    // Standardizing filename: timestamp-originalName (removing spaces)
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `${uniqueSuffix}-${file.originalname.replace(/\s+/g, '_')}`);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|pdf/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    
    if (extname && mimetype) {
      return cb(null, true);
    }
    cb(new Error('Format Error: Only images (jpeg, jpg, png) and PDFs are allowed'));
  }
});

// Route: Register Volunteer
// Make sure your Frontend FormData uses .append('photo', file) and .append('aadhaarCard', file)
router.post('/register', protect, upload.fields([
  { name: 'photo', maxCount: 1 },
  { name: 'aadhaarCard', maxCount: 1 }
]), registerVolunteer);

router.get('/', protect, getAllVolunteers);
router.get('/check', protect, checkVolunteerStatus);
router.get('/:id', protect, getVolunteerById);

module.exports = router;