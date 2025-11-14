const express = require('express');
const { register, login, updatePassword } = require('../controllers/authController');
const { authMiddleware } = require('../middleware/auth');
const {
  validateName,
  validateEmail,
  validatePassword,
  validateAddress,
  handleValidationErrors
} = require('../utils/validation');

const router = express.Router();

router.post('/register',
  validateName,
  validateEmail,
  validatePassword,
  validateAddress,
  handleValidationErrors,
  register
);

router.post('/login',
  validateEmail,
  validatePassword,
  handleValidationErrors,
  login
);

router.put('/update-password',
  authMiddleware,
  validatePassword,
  handleValidationErrors,
  updatePassword
);

module.exports = router;
