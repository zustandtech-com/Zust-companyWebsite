const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const contactController = require('../controllers/contactController');
const auth = require('../middleware/auth');

// Public routes
router.post('/submit', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('message').notEmpty().withMessage('Message is required')
], contactController.submitContact);

router.post('/inquiry', contactController.submitInquiry);

// Admin routes (protected)
router.get('/all', auth, contactController.getAllContacts);
router.get('/:id', auth, contactController.getContact);
router.put('/:id', auth, contactController.updateContactStatus);
router.delete('/:id', auth, contactController.deleteContact);

module.exports = router;