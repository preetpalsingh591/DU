const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Import routes
const predictRoutes = require('./routes/predict');
const leadsRoutes = require('./routes/leads');
const coursesRoutes = require('./routes/courses');
const testConnectionRoutes = require('./routes/test-connection');

// Routes
app.use('/api/predict', predictRoutes);
app.use('/api/leads', leadsRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/test-connection', testConnectionRoutes);

// Health check route
app.get('/api', (req, res) => {
  res.json({ message: 'DU Predictor API is running', status: 'ok' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ 
    error: 'Internal server error', 
    details: process.env.NODE_ENV === 'development' ? err.message : undefined 
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📱 API endpoints available at http://localhost:${PORT}/api`);
});

module.exports = app;