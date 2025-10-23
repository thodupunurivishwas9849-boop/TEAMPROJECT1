import User from '../models/User.js';
import { generateToken } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { validationResult } from 'express-validator';

export const register = asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).render('register', {
      title: 'Register - FitLife',
      errors: errors.array(),
      user: null
    });
  }

  const { name, email, password, age, gender, goals } = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).render('register', {
      title: 'Register - FitLife',
      error: 'User already exists with this email',
      user: null
    });
  }

  // Create user
  const user = await User.create({
    name,
    email,
    password,
    age,
    goals: Array.isArray(goals) ? goals : (goals ? goals.split(',').map(goal => goal.trim()) : [])
  });

  // Generate token
  const token = generateToken(user._id);

  // Set cookie and redirect
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  });

  res.redirect('/dashboard');
});

export const login = asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).render('login', {
      title: 'Login - FitLife',
      errors: errors.array(),
      user: null
    });
  }

  const { email, password } = req.body;

  // Find user and include password
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    return res.status(401).render('login', {
      title: 'Login - FitLife',
      error: 'Invalid credentials',
      user: null
    });
  }

  // Check password
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return res.status(401).render('login', {
      title: 'Login - FitLife',
      error: 'Invalid credentials',
      user: null
    });
  }

  // Check if account is active
  if (!user.isActive) {
    return res.status(401).render('login', {
      title: 'Login - FitLife',
      error: 'Account is deactivated',
      user: null
    });
  }

  // Update last login
  user.lastLogin = new Date();
  await user.save();

  // Generate token
  const token = generateToken(user._id);

  // Set cookie and redirect
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  });

  res.redirect('/dashboard');
});

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie('token');
  res.redirect('/');
});

export const getLoginPage = asyncHandler(async (req, res) => {
  res.render('login', {
    title: 'Login - FitLife',
    user: null
  });
});

export const getRegisterPage = asyncHandler(async (req, res) => {
  res.render('register', {
    title: 'Register - FitLife',
    user: null
  });
});
