/**
 * Main application file
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bfhlRoutes = require('./routes/bfhlRoutes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());

// Parse JSON bodies
app.use(express.json());

// Parse text/plain bodies and try to parse as JSON
app.use(express.text({ type: 'text/plain' }));
app.use((req, res, next) => {
  // If body is a string (from text/plain), try to parse as JSON
  if (typeof req.body === 'string' && (req.body.trim().startsWith('{') || req.body.trim().startsWith('['))) {
    try {
      req.body = JSON.parse(req.body);
    } catch (e) {
      // If parsing fails, leave as is
    }
  }
  next();
});

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Request logging middleware (optional, for debugging)
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  if (req.method === 'POST') {
    console.log('Request body:', JSON.stringify(req.body));
  }
  next();
});

// Routes
app.use('/', bfhlRoutes);

// 404 handler
app.use(notFoundHandler);

// Global error handler
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;

