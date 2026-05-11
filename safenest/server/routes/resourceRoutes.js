const express = require('express');
const router = express.Router();
const { 
  createResourceRequest, 
  getAllResources, 
  fulfillResource,
  getMyRequests 
} = require('../controllers/resourceController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createResourceRequest)
  .get(protect, getAllResources);

router.get('/my-requests', protect, getMyRequests);
router.put('/:id/fulfill', protect, fulfillResource);

module.exports = router;
