/**
 * Standardized response utility functions
 */

const OFFICIAL_EMAIL = process.env.OFFICIAL_EMAIL || 'your.email@chitkara.edu.in';

/**
 * Send success response
 * @param {Object} res - Express response object
 * @param {*} data - Response data
 * @param {number} statusCode - HTTP status code (default: 200)
 */
const sendSuccess = (res, data, statusCode = 200) => {
  return res.status(statusCode).json({
    is_success: true,
    official_email: OFFICIAL_EMAIL,
    data: data
  });
};

/**
 * Send error response
 * @param {Object} res - Express response object
 * @param {string} message - Error message
 * @param {number} statusCode - HTTP status code (default: 400)
 */
const sendError = (res, message, statusCode = 400) => {
  return res.status(statusCode).json({
    is_success: false,
    official_email: OFFICIAL_EMAIL,
    error: message
  });
};

module.exports = {
  sendSuccess,
  sendError
};

