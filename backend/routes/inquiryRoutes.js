const express = require('express');
const router = express.Router();
const inquiryController = require('../controllers/inquiryController');
const auth = require('../middleware/auth');

// Public route
router.post('/', inquiryController.submitInquiry);

// Admin route
router.get('/', auth, inquiryController.getAllInquiries);

module.exports = router;