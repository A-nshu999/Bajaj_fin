/**
 * BFHL Routes
 */

const express = require('express');
const router = express.Router();
const { handleBFHL } = require('../controllers/bfhlController');
const { validateBFHLRequest } = require('../middleware/validator');

const OFFICIAL_EMAIL = process.env.OFFICIAL_EMAIL || 'divyanshu3815.beai23@chitkara.edu.in';

/**
 * POST /bfhl - Main BFHL endpoint
 */
router.post('/bfhl', validateBFHLRequest, handleBFHL);

/**
 * GET /health - Health check endpoint
 */
router.get('/health', (req, res) => {
  return res.status(200).json({
    is_success: true,
    official_email: OFFICIAL_EMAIL
  });
});

module.exports = router;

