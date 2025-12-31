require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const orderRoutes = require('./routes/order');
const profileRoutes = require('./routes/profile');
const securityMiddlewares = require('./middleware/security');
const { errorHandler } = require('./middleware/error');

const app = express();

// Security Middleware
app.use(cors());
app.use(express.json());

// Apply security middleware functions individually to avoid conflicts
securityMiddlewares.forEach(middleware => {
  app.use(middleware);
});

// Database connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

// Routes
app.use('/api', authRoutes);
app.use('/api', orderRoutes);
app.use('/api', profileRoutes);

// Handle 404
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Not Found'
  });
});

// Error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;