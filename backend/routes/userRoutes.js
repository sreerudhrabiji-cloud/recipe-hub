const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getUserProfile,
  toggleFavorite,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// Auth routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// User profile & favorites routes
router.get('/profile', protect, getUserProfile);
router.post('/favorites', protect, toggleFavorite);

module.exports = router;
