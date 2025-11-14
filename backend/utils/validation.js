const { body, validationResult } = require('express-validator');

const validateName = body('name')
  .trim()
  .notEmpty()
  .withMessage('Name is required')
  .isLength({ min: 20, max: 60 })
  .withMessage('Name must be between 20 and 60 characters');

const validateEmail = body('email')
  .trim()
  .toLowerCase()
  .notEmpty()
  .withMessage('Email is required')
  .isEmail()
  .withMessage('Invalid email format');

const validatePassword = body('password')
  .notEmpty()
  .withMessage('Password is required')
  .isLength({ min: 8, max: 16 })
  .withMessage('Password must be 8-16 characters')
  .matches(/[A-Z]/)
  .withMessage('Password must contain at least one uppercase letter')
  .matches(/[!@#$%^&*]/)
  .withMessage('Password must contain at least one special character');

const validateAddress = body('address')
  .optional({ checkFalsy: false })
  .trim()
  .isLength({ max: 400 })
  .withMessage('Address must not exceed 400 characters');

const validateRating = body('rating')
  .isInt({ min: 1, max: 5 })
  .withMessage('Rating must be between 1 and 5');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map(err => err.msg);
    console.log('Validation errors:', errorMessages);
    return res.status(400).json({ 
      message: errorMessages[0], 
      errors: errorMessages,
      success: false 
    });
  }
  next();
};

module.exports = {
  validateName,
  validateEmail,
  validatePassword,
  validateAddress,
  validateRating,
  handleValidationErrors
};
