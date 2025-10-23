import { asyncHandler } from '../middleware/errorHandler.js';

export const getHome = asyncHandler(async (req, res) => {
  res.render('index', {
    title: 'FitLife - Your Complete Fitness Journey',
    user: req.user || null
  });
});

export const getDashboard = asyncHandler(async (req, res) => {
  if (!req.user) {
    return res.redirect('/login');
  }

  res.render('dashboard', {
    title: 'Dashboard - FitLife',
    user: req.user
  });
});

export const getAbout = asyncHandler(async (req, res) => {
  res.render('about', {
    title: 'About Us - FitLife',
    user: req.user || null
  });
});

export const getContact = asyncHandler(async (req, res) => {
  res.render('contact', {
    title: 'Contact Us - FitLife',
    user: req.user || null
  });
});
