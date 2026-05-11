const express = require('express');
const router = express.Router();
const { createIDCard, getIDCard, updateIDCard } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.route('/idcard')
  .post(protect, createIDCard)
  .get(protect, getIDCard)
  .put(protect, updateIDCard);

module.exports = router;
