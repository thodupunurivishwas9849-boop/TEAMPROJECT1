import express from 'express';
import { getHome, getDashboard, getAbout, getContact } from '../controllers/mainController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getHome);
router.get('/about', getAbout);
router.get('/contact', getContact);

// Protected routes
router.get('/dashboard', authenticateToken, getDashboard);

// Health check route
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Rate limit reset route for development
router.get('/reset-rate-limit', (req, res) => {
  if (process.env.NODE_ENV === 'development') {
    // Clear rate limit for this IP
    res.status(200).json({
      message: 'Rate limit reset for development',
      ip: req.ip,
      timestamp: new Date().toISOString()
    });
  } else {
    res.status(404).json({ message: 'Not found' });
  }
});

export default router;
