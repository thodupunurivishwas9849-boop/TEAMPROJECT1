import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { config } from '../config/env.js';

export const authenticateToken = async (req, res, next) => {
  try {
    // Check for token in cookies first (for web requests)
    let token = req.cookies.token;
    
    // If no cookie token, check Authorization header (for API requests)
    if (!token) {
      const authHeader = req.headers['authorization'];
      token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
    }

    if (!token) {
      // For web requests, redirect to login
      if (req.accepts('html')) {
        return res.redirect('/auth/login');
      }
      // For API requests, return JSON error
      return res.status(401).json({ 
        success: false, 
        message: 'Access token required' 
      });
    }

    const decoded = jwt.verify(token, config.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');
    
    if (!user) {
      // Clear invalid cookie
      res.clearCookie('token');
      if (req.accepts('html')) {
        return res.redirect('/auth/login');
      }
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid token - user not found' 
      });
    }

    if (!user.isActive) {
      res.clearCookie('token');
      if (req.accepts('html')) {
        return res.redirect('/auth/login');
      }
      return res.status(401).json({ 
        success: false, 
        message: 'Account is deactivated' 
      });
    }

    req.user = user;
    next();
  } catch (error) {
    // Clear invalid cookie
    res.clearCookie('token');
    
    if (error.name === 'JsonWebTokenError') {
      if (req.accepts('html')) {
        return res.redirect('/auth/login');
      }
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid token' 
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      if (req.accepts('html')) {
        return res.redirect('/auth/login');
      }
      return res.status(401).json({ 
        success: false, 
        message: 'Token expired' 
      });
    }

    if (req.accepts('html')) {
      return res.redirect('/auth/login');
    }
    return res.status(500).json({ 
      success: false, 
      message: 'Authentication error' 
    });
  }
};

export const generateToken = (userId) => {
  return jwt.sign({ id: userId }, config.JWT_SECRET, {
    expiresIn: config.JWT_EXPIRE
  });
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, config.JWT_SECRET);
  } catch (error) {
    return null;
  }
};
