const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');

// ===== PUBLIC ROUTES (No Auth Required) =====

// @route   POST /api/auth/register
// @desc    Register new admin (for setup - can be disabled later)
router.post('/register', authController.register);

// @route   POST /api/auth/login
// @desc    Login admin
router.post('/login', authController.login);

// ===== PROTECTED ROUTES (Auth Required) =====

// @route   GET /api/auth/verify
// @desc    Verify token and get admin info
router.get('/verify', auth, authController.verify);

// @route   POST /api/auth/change-password
// @desc    Change password
router.post('/change-password', auth, authController.changePassword);

module.exports = router;