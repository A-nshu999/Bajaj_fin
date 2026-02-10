/**
 * Global error handler middleware
 */

const { sendError } = require('../utils/response');

/**
 * Global error handler
 */
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Handle validation errors
  if (err.name === 'ValidationError') {
    return sendError(res, err.message, 400);
  }

  // Handle API errors
  if (err.message && err.message.includes('API error')) {
    return sendError(res, err.message, 502);
  }

  // Handle generic errors
  const message = err.message || 'Internal server error';
  const statusCode = err.statusCode || 500;

  return sendError(res, message, statusCode);
};

/**
 * 404 handler
 */
const notFoundHandler = (req, res) => {
  return sendError(res, `Route ${req.originalUrl} not found`, 404);
};

module.exports = {
  errorHandler,
  notFoundHandler
};

