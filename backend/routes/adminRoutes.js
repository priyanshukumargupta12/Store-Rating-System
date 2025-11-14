const express = require('express');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const { getDashboard, addUser, getUsers, addStore, getStores } = require('../controllers/adminController');
const {
  validateName, validateEmail, validatePassword, validateAddress,
  handleValidationErrors
} = require('../utils/validation');

const router = express.Router();

router.get('/dashboard', authMiddleware, roleMiddleware('admin'), getDashboard);
router.post('/add-user',
  authMiddleware, roleMiddleware('admin'),
  validateName, validateEmail, validatePassword, validateAddress, handleValidationErrors,
  addUser
);
router.get('/users', authMiddleware, roleMiddleware('admin'), getUsers);
router.post('/add-store',
  authMiddleware, roleMiddleware('admin'),
  validateName, validateEmail, validateAddress, handleValidationErrors,
  addStore
);
router.get('/stores', authMiddleware, roleMiddleware('admin'), getStores);

module.exports = router;
