import Diet from '../models/Diet.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { validationResult } from 'express-validator';

export const getAllDiets = asyncHandler(async (req, res) => {
  // Sample diet plans data
  const sampleDiets = [
    {
      _id: '1',
      title: 'Mediterranean Diet Plan',
      description: 'A heart-healthy eating plan inspired by the traditional dietary patterns of countries bordering the Mediterranean Sea.',
      category: 'weight_loss',
      difficulty: 'easy',
      duration: '4 weeks',
      calories: 1800,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM0Q0FGNTUiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      meals: [
        { name: 'Breakfast', description: 'Greek yogurt with berries and nuts' },
        { name: 'Lunch', description: 'Grilled salmon with quinoa and vegetables' },
        { name: 'Dinner', description: 'Mediterranean pasta with olive oil and herbs' }
      ],
      benefits: ['Heart Health', 'Weight Loss', 'Brain Function', 'Longevity'],
      rating: { average: 4.5, count: 120 }
    },
    {
      _id: '2',
      title: 'Keto Diet Plan',
      description: 'A high-fat, low-carbohydrate diet that puts your body into a state of ketosis for rapid weight loss.',
      category: 'weight_loss',
      difficulty: 'intermediate',
      duration: '6 weeks',
      calories: 1500,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiNGRjk5MzMiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      meals: [
        { name: 'Breakfast', description: 'Avocado and eggs with bacon' },
        { name: 'Lunch', description: 'Caesar salad with grilled chicken' },
        { name: 'Dinner', description: 'Steak with roasted vegetables' }
      ],
      benefits: ['Rapid Weight Loss', 'Improved Mental Clarity', 'Reduced Hunger', 'Better Blood Sugar Control'],
      rating: { average: 4.2, count: 95 }
    },
    {
      _id: '3',
      title: 'Muscle Building Diet',
      description: 'High-protein diet designed to support muscle growth and recovery for athletes and fitness enthusiasts.',
      category: 'muscle_gain',
      difficulty: 'advanced',
      duration: '8 weeks',
      calories: 2500,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM2NjdFRUEiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      meals: [
        { name: 'Breakfast', description: 'Protein smoothie with oats and banana' },
        { name: 'Lunch', description: 'Grilled chicken breast with sweet potato' },
        { name: 'Dinner', description: 'Salmon with brown rice and broccoli' }
      ],
      benefits: ['Muscle Growth', 'Improved Recovery', 'Increased Strength', 'Better Performance'],
      rating: { average: 4.7, count: 150 }
    },
    {
      _id: '4',
      title: 'Detox Cleanse Diet',
      description: 'A short-term diet plan designed to eliminate toxins and reset your digestive system.',
      category: 'detox',
      difficulty: 'easy',
      duration: '3 days',
      calories: 1200,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM5OEM0MDAiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      meals: [
        { name: 'Breakfast', description: 'Green smoothie with spinach and apple' },
        { name: 'Lunch', description: 'Raw vegetable salad with lemon dressing' },
        { name: 'Dinner', description: 'Steamed vegetables with herbal tea' }
      ],
      benefits: ['Toxin Elimination', 'Improved Digestion', 'Increased Energy', 'Clearer Skin'],
      rating: { average: 4.0, count: 80 }
    }
  ];

  res.render('diet', {
    title: 'Diet Plans - FitLife',
    user: req.user || null,
    diets: sampleDiets,
    pagination: {
      page: 1,
      pages: 1,
      total: sampleDiets.length,
      hasNext: false,
      hasPrev: false
    },
    filters: {
      category: req.query.category || '',
      difficulty: req.query.difficulty || '',
      search: req.query.search || ''
    }
  });
});

export const getDietById = asyncHandler(async (req, res) => {
  // Sample diet plans data (same as in getAllDiets)
  const sampleDiets = [
    {
      _id: '1',
      title: 'Mediterranean Diet Plan',
      description: 'A heart-healthy eating plan inspired by the traditional dietary patterns of countries bordering the Mediterranean Sea.',
      category: 'weight_loss',
      difficulty: 'easy',
      duration: '4 weeks',
      calories: 1800,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM0Q0FGNTUiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      meals: [
        { name: 'Breakfast', description: 'Greek yogurt with berries and nuts' },
        { name: 'Lunch', description: 'Grilled salmon with quinoa and vegetables' },
        { name: 'Dinner', description: 'Mediterranean pasta with olive oil and herbs' }
      ],
      benefits: ['Heart Health', 'Weight Loss', 'Brain Function', 'Longevity'],
      rating: { average: 4.5, count: 120 }
    },
    {
      _id: '2',
      title: 'Keto Diet Plan',
      description: 'A high-fat, low-carbohydrate diet that puts your body into a state of ketosis for rapid weight loss.',
      category: 'weight_loss',
      difficulty: 'intermediate',
      duration: '6 weeks',
      calories: 1500,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiNGRjk5MzMiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      meals: [
        { name: 'Breakfast', description: 'Avocado and eggs with bacon' },
        { name: 'Lunch', description: 'Caesar salad with grilled chicken' },
        { name: 'Dinner', description: 'Steak with roasted vegetables' }
      ],
      benefits: ['Rapid Weight Loss', 'Improved Mental Clarity', 'Reduced Hunger', 'Better Blood Sugar Control'],
      rating: { average: 4.2, count: 95 }
    },
    {
      _id: '3',
      title: 'Muscle Building Diet',
      description: 'High-protein diet designed to support muscle growth and recovery for athletes and fitness enthusiasts.',
      category: 'muscle_gain',
      difficulty: 'advanced',
      duration: '8 weeks',
      calories: 2500,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM2NjdFRUEiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      meals: [
        { name: 'Breakfast', description: 'Protein smoothie with oats and banana' },
        { name: 'Lunch', description: 'Grilled chicken breast with sweet potato' },
        { name: 'Dinner', description: 'Salmon with brown rice and broccoli' }
      ],
      benefits: ['Muscle Growth', 'Improved Recovery', 'Increased Strength', 'Better Performance'],
      rating: { average: 4.7, count: 150 }
    },
    {
      _id: '4',
      title: 'Detox Cleanse Diet',
      description: 'A short-term diet plan designed to eliminate toxins and reset your digestive system.',
      category: 'detox',
      difficulty: 'easy',
      duration: '3 days',
      calories: 1200,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM5OEM0MDAiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      meals: [
        { name: 'Breakfast', description: 'Green smoothie with spinach and apple' },
        { name: 'Lunch', description: 'Raw vegetable salad with lemon dressing' },
        { name: 'Dinner', description: 'Steamed vegetables with herbal tea' }
      ],
      benefits: ['Toxin Elimination', 'Improved Digestion', 'Increased Energy', 'Clearer Skin'],
      rating: { average: 4.0, count: 80 }
    }
  ];

  // Find the diet by ID from sample data
  const diet = sampleDiets.find(d => d._id === req.params.id);

  if (!diet) {
    return res.status(404).render('404', {
      title: 'Not Found - FitLife',
      user: req.user || null,
      message: 'Diet plan not found'
    });
  }

  res.render('diet-detail', {
    title: `${diet.title} - FitLife`,
    user: req.user || null,
    diet,
    req
  });
});

export const createDiet = asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  const dietData = {
    ...req.body,
    nutritionist: req.user._id,
    meals: req.body.meals ? JSON.parse(req.body.meals) : [],
    restrictions: req.body.restrictions ? req.body.restrictions.split(',').map(r => r.trim()) : [],
    benefits: req.body.benefits ? req.body.benefits.split(',').map(b => b.trim()) : [],
    tags: req.body.tags ? req.body.tags.split(',').map(t => t.trim()) : []
  };

  if (req.file) {
    dietData.image = `/uploads/diets/${req.file.filename}`;
  }

  const diet = await Diet.create(dietData);

  res.status(201).json({
    success: true,
    data: diet
  });
});

export const updateDiet = asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  const diet = await Diet.findById(req.params.id);
  
  if (!diet) {
    return res.status(404).json({
      success: false,
      message: 'Diet plan not found'
    });
  }

  // Check if user is nutritionist or admin
  if (diet.nutritionist.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to update this diet plan'
    });
  }

  const updateData = { ...req.body };
  
  if (req.body.meals) {
    updateData.meals = JSON.parse(req.body.meals);
  }
  
  if (req.body.restrictions) {
    updateData.restrictions = req.body.restrictions.split(',').map(r => r.trim());
  }
  
  if (req.body.benefits) {
    updateData.benefits = req.body.benefits.split(',').map(b => b.trim());
  }
  
  if (req.body.tags) {
    updateData.tags = req.body.tags.split(',').map(t => t.trim());
  }

  if (req.file) {
    updateData.image = `/uploads/diets/${req.file.filename}`;
  }

  const updatedDiet = await Diet.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true, runValidators: true }
  );

  res.json({
    success: true,
    data: updatedDiet
  });
});

export const deleteDiet = asyncHandler(async (req, res) => {
  const diet = await Diet.findById(req.params.id);
  
  if (!diet) {
    return res.status(404).json({
      success: false,
      message: 'Diet plan not found'
    });
  }

  // Check if user is nutritionist or admin
  if (diet.nutritionist.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to delete this diet plan'
    });
  }

  await Diet.findByIdAndUpdate(req.params.id, { isActive: false });

  res.json({
    success: true,
    message: 'Diet plan deleted successfully'
  });
});

export const rateDiet = asyncHandler(async (req, res) => {
  const { rating } = req.body;
  
  if (rating < 1 || rating > 5) {
    return res.status(400).json({
      success: false,
      message: 'Rating must be between 1 and 5'
    });
  }

  const diet = await Diet.findById(req.params.id);
  
  if (!diet) {
    return res.status(404).json({
      success: false,
      message: 'Diet plan not found'
    });
  }

  // Update rating
  const newAverage = ((diet.rating.average * diet.rating.count) + rating) / (diet.rating.count + 1);
  
  await Diet.findByIdAndUpdate(req.params.id, {
    'rating.average': newAverage,
    'rating.count': diet.rating.count + 1
  });

  res.json({
    success: true,
    message: 'Rating submitted successfully'
  });
});

export const getDietCategories = asyncHandler(async (req, res) => {
  const categories = await Diet.distinct('category', { isActive: true });
  
  res.json({
    success: true,
    data: categories
  });
});

export const calculateCalories = asyncHandler(async (req, res) => {
  const { age, weight, height, gender, activityLevel, goal } = req.body;
  
  // Basic BMR calculation (Mifflin-St Jeor Equation)
  let bmr;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }
  
  // Activity multipliers
  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9
  };
  
  const tdee = bmr * activityMultipliers[activityLevel];
  
  // Goal adjustments
  const goalAdjustments = {
    weight_loss: -500,
    muscle_gain: 300,
    maintenance: 0
  };
  
  const targetCalories = Math.round(tdee + goalAdjustments[goal]);
  
  res.json({
    success: true,
    data: {
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      targetCalories,
      macronutrients: {
        protein: Math.round(targetCalories * 0.25 / 4), // 25% protein
        carbs: Math.round(targetCalories * 0.45 / 4),   // 45% carbs
        fat: Math.round(targetCalories * 0.30 / 9)      // 30% fat
      }
    }
  });
});
