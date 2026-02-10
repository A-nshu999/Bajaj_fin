/**
 * Request validation middleware
 */

const { body, validationResult } = require('express-validator');
const { sendError } = require('../utils/response');

/**
 * Validate POST /bfhl request body
 */
const validateBFHLRequest = [
  body().custom((value, { req }) => {
    // Check if body is empty or not parsed
    if (!req.body || typeof req.body !== 'object' || Object.keys(req.body).length === 0) {
      throw new Error('Request body is empty or invalid. Please ensure Content-Type is application/json and body contains exactly one of: fibonacci, prime, lcm, hcf, AI');
    }

    const keys = Object.keys(req.body);
    const allowedKeys = ['fibonacci', 'prime', 'lcm', 'hcf', 'AI'];
    const presentKeys = keys.filter(key => allowedKeys.includes(key));

    if (presentKeys.length === 0) {
      throw new Error('Request body must contain exactly one of: fibonacci, prime, lcm, hcf, AI');
    }

    if (presentKeys.length > 1) {
      throw new Error('Request body must contain exactly one key, not multiple');
    }

    return true;
  }),

  body('fibonacci').optional().isInt({ min: 0 }).withMessage('fibonacci must be a non-negative integer'),
  
  body('prime').optional().isArray({ min: 1 }).withMessage('prime must be a non-empty array'),
  body('prime.*').optional().isInt().withMessage('All elements in prime array must be integers'),
  
  body('lcm').optional().isArray({ min: 1 }).withMessage('lcm must be a non-empty array'),
  body('lcm.*').optional().isInt().withMessage('All elements in lcm array must be integers'),
  
  body('hcf').optional().isArray({ min: 1 }).withMessage('hcf must be a non-empty array'),
  body('hcf.*').optional().isInt().withMessage('All elements in hcf array must be integers'),
  
  body('AI').optional().isString().trim().notEmpty().withMessage('AI must be a non-empty string'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const errorMessages = errors.array().map(err => err.msg).join(', ');
      return sendError(res, errorMessages, 400);
    }
    next();
  }
];

module.exports = {
  validateBFHLRequest
};

