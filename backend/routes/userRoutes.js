const express = require('express');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const { getStores, submitRating } = require('../controllers/userController');
const { validateRating, handleValidationErrors } = require('../utils/validation');

const router = express.Router();

router.get('/stores', authMiddleware, roleMiddleware('normal_user'), getStores);
router.post('/submit-rating',
  authMiddleware, roleMiddleware('normal_user'),
  validateRating, handleValidationErrors,
  submitRating
);

module.exports = router;
