const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const hpp = require('hpp');

// Rate limiting middleware
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again in 15 minutes',
  standardHeaders: true,
  legacyHeaders: false,
});

// Security middleware array
const securityMiddlewares = [
  helmet(), // Set security HTTP headers
  limiter,  // Apply rate limiting
  hpp()     // Protect against HTTP Parameter Pollution
  // xss()  // Temporarily disabled due to compatibility issues
];

module.exports = securityMiddlewares;