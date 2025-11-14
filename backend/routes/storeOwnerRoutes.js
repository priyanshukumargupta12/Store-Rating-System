const express = require('express');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const { getDashboard } = require('../controllers/storeOwnerController');

const router = express.Router();

router.get('/dashboard', authMiddleware, roleMiddleware('store_owner'), getDashboard);

module.exports = router;
