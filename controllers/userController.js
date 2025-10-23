import User from '../models/User.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { validationResult } from 'express-validator';

export const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  
  res.render('profile', {
    title: 'Profile - FitLife',
    user: user
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).render('profile', {
      title: 'Profile - FitLife',
      errors: errors.array(),
      user: req.user
    });
  }

  const { name, age, weight, height, fitnessLevel, goals } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user._id,
    {
      name,
      age,
      weight,
      height,
      fitnessLevel,
      goals: goals ? goals.split(',').map(goal => goal.trim()) : req.user.goals
    },
    { new: true, runValidators: true }
  );

  res.render('profile', {
    title: 'Profile - FitLife',
    user: user,
    success: 'Profile updated successfully'
  });
});

export const uploadAvatar = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'No file uploaded'
    });
  }

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { avatar: `/uploads/profiles/${req.file.filename}` },
    { new: true }
  );

  res.json({
    success: true,
    message: 'Avatar uploaded successfully',
    avatar: user.avatar
  });
});

export const getAllUsers = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const users = await User.find({ isActive: true })
    .select('-password')
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const total = await User.countDocuments({ isActive: true });

  res.json({
    success: true,
    count: users.length,
    total,
    page,
    pages: Math.ceil(total / limit),
    data: users
  });
});

export const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  res.json({
    success: true,
    data: user
  });
});

export const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  ).select('-password');

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  res.json({
    success: true,
    data: user
  });
});

export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { isActive: false },
    { new: true }
  );

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  res.json({
    success: true,
    message: 'User deactivated successfully'
  });
});

export const getUserStats = asyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments({ isActive: true });
  const newUsersThisMonth = await User.countDocuments({
    isActive: true,
    createdAt: {
      $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
    }
  });

  const fitnessLevelStats = await User.aggregate([
    { $match: { isActive: true } },
    { $group: { _id: '$fitnessLevel', count: { $sum: 1 } } }
  ]);

  res.json({
    success: true,
    data: {
      totalUsers,
      newUsersThisMonth,
      fitnessLevelStats
    }
  });
});
