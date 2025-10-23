import Suggestion from '../models/Suggestion.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { validationResult } from 'express-validator';

export const getAllSuggestions = asyncHandler(async (req, res) => {
  // Sample suggestions data
  const sampleSuggestions = [
    {
      _id: '1',
      title: 'Stay Hydrated Throughout the Day',
      content: 'Drink at least 8 glasses of water daily. Start your morning with a glass of water and keep a water bottle with you at all times. Proper hydration improves energy levels, supports digestion, and helps maintain healthy skin.',
      category: 'nutrition',
      type: 'tip',
      priority: 'high',
      targetAudience: 'all',
      isFeatured: true,
      tags: ['hydration', 'health', 'wellness'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM0Q0FGNTUiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      createdAt: new Date(),
      rating: { average: 4.8, count: 156 }
    },
    {
      _id: '2',
      title: 'Get 7-9 Hours of Quality Sleep',
      content: 'Adequate sleep is crucial for physical and mental health. Establish a consistent sleep schedule, create a relaxing bedtime routine, and avoid screens 1 hour before bed. Quality sleep improves memory, immune function, and mood.',
      category: 'lifestyle',
      type: 'tip',
      priority: 'high',
      targetAudience: 'all',
      isFeatured: true,
      tags: ['sleep', 'recovery', 'health'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM2NjdFRUEiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      createdAt: new Date(),
      rating: { average: 4.6, count: 134 }
    },
    {
      _id: '3',
      title: 'Practice Mindful Eating',
      content: 'Eat slowly, savor each bite, and pay attention to hunger and fullness cues. Avoid distractions like TV or phones while eating. Mindful eating helps with portion control and improves digestion.',
      category: 'nutrition',
      type: 'tip',
      priority: 'medium',
      targetAudience: 'all',
      isFeatured: false,
      tags: ['mindfulness', 'eating', 'digestion'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiNGRjk5MzMiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      createdAt: new Date(),
      rating: { average: 4.4, count: 89 }
    },
    {
      _id: '4',
      title: 'Take Regular Movement Breaks',
      content: 'If you have a desk job, take a 5-minute break every hour to stand up, stretch, or walk around. This improves circulation, reduces muscle tension, and boosts productivity.',
      category: 'fitness',
      type: 'tip',
      priority: 'medium',
      targetAudience: 'office_workers',
      isFeatured: false,
      tags: ['movement', 'desk_job', 'productivity'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM5OEM0MDAiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      createdAt: new Date(),
      rating: { average: 4.3, count: 67 }
    },
    {
      _id: '5',
      title: 'Include Protein in Every Meal',
      content: 'Protein helps maintain muscle mass, keeps you full longer, and supports recovery. Aim for 20-30g of protein per meal from sources like lean meats, fish, eggs, dairy, or plant-based options.',
      category: 'nutrition',
      type: 'tip',
      priority: 'high',
      targetAudience: 'fitness_enthusiasts',
      isFeatured: false,
      tags: ['protein', 'muscle', 'nutrition'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiNGRjk5MzMiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      createdAt: new Date(),
      rating: { average: 4.7, count: 98 }
    }
  ];

  res.render('suggestions', {
    title: 'Health & Fitness Tips - FitLife',
    user: req.user || null,
    suggestions: sampleSuggestions,
    pagination: {
      page: 1,
      pages: 1,
      total: sampleSuggestions.length,
      hasNext: false,
      hasPrev: false
    },
    filters: {
      category: req.query.category || '',
      type: req.query.type || '',
      priority: req.query.priority || '',
      targetAudience: req.query.targetAudience || '',
      featured: req.query.featured || '',
      search: req.query.search || ''
    }
  });
});

export const getSuggestionById = asyncHandler(async (req, res) => {
  const suggestion = await Suggestion.findById(req.params.id)
    .populate('author', 'name avatar')
    .populate('comments.user', 'name avatar')
    .populate('relatedSuggestions', 'title category type');

  if (!suggestion || !suggestion.isActive) {
    return res.status(404).render('404', {
      title: 'Not Found - FitLife',
      user: req.user || null,
      message: 'Suggestion not found'
    });
  }

  // Increment view count
  suggestion.views += 1;
  await suggestion.save();

  res.render('suggestion-detail', {
    title: `${suggestion.title} - FitLife`,
    user: req.user || null,
    suggestion
  });
});

export const createSuggestion = asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  const suggestionData = {
    ...req.body,
    author: req.user._id,
    tags: req.body.tags ? req.body.tags.split(',').map(t => t.trim()) : [],
    relatedSuggestions: req.body.relatedSuggestions ? req.body.relatedSuggestions.split(',').map(id => id.trim()) : []
  };

  if (req.file) {
    suggestionData.image = `/uploads/suggestions/${req.file.filename}`;
  }

  const suggestion = await Suggestion.create(suggestionData);

  res.status(201).json({
    success: true,
    data: suggestion
  });
});

export const updateSuggestion = asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  const suggestion = await Suggestion.findById(req.params.id);
  
  if (!suggestion) {
    return res.status(404).json({
      success: false,
      message: 'Suggestion not found'
    });
  }

  // Check if user is author or admin
  if (suggestion.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to update this suggestion'
    });
  }

  const updateData = { ...req.body };
  
  if (req.body.tags) {
    updateData.tags = req.body.tags.split(',').map(t => t.trim());
  }
  
  if (req.body.relatedSuggestions) {
    updateData.relatedSuggestions = req.body.relatedSuggestions.split(',').map(id => id.trim());
  }

  if (req.file) {
    updateData.image = `/uploads/suggestions/${req.file.filename}`;
  }

  const updatedSuggestion = await Suggestion.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true, runValidators: true }
  );

  res.json({
    success: true,
    data: updatedSuggestion
  });
});

export const deleteSuggestion = asyncHandler(async (req, res) => {
  const suggestion = await Suggestion.findById(req.params.id);
  
  if (!suggestion) {
    return res.status(404).json({
      success: false,
      message: 'Suggestion not found'
    });
  }

  // Check if user is author or admin
  if (suggestion.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to delete this suggestion'
    });
  }

  await Suggestion.findByIdAndUpdate(req.params.id, { isActive: false });

  res.json({
    success: true,
    message: 'Suggestion deleted successfully'
  });
});

export const likeSuggestion = asyncHandler(async (req, res) => {
  const suggestion = await Suggestion.findById(req.params.id);
  
  if (!suggestion) {
    return res.status(404).json({
      success: false,
      message: 'Suggestion not found'
    });
  }

  const userId = req.user._id.toString();
  
  // Check if user already liked
  if (suggestion.likes.includes(userId)) {
    return res.status(400).json({
      success: false,
      message: 'You have already liked this suggestion'
    });
  }

  // Remove from dislikes if present
  suggestion.dislikes = suggestion.dislikes.filter(id => id.toString() !== userId);
  
  // Add to likes
  suggestion.likes.push(userId);
  
  await suggestion.save();

  res.json({
    success: true,
    message: 'Suggestion liked successfully',
    likeCount: suggestion.likes.length,
    dislikeCount: suggestion.dislikes.length
  });
});

export const dislikeSuggestion = asyncHandler(async (req, res) => {
  const suggestion = await Suggestion.findById(req.params.id);
  
  if (!suggestion) {
    return res.status(404).json({
      success: false,
      message: 'Suggestion not found'
    });
  }

  const userId = req.user._id.toString();
  
  // Check if user already disliked
  if (suggestion.dislikes.includes(userId)) {
    return res.status(400).json({
      success: false,
      message: 'You have already disliked this suggestion'
    });
  }

  // Remove from likes if present
  suggestion.likes = suggestion.likes.filter(id => id.toString() !== userId);
  
  // Add to dislikes
  suggestion.dislikes.push(userId);
  
  await suggestion.save();

  res.json({
    success: true,
    message: 'Suggestion disliked successfully',
    likeCount: suggestion.likes.length,
    dislikeCount: suggestion.dislikes.length
  });
});

export const addComment = asyncHandler(async (req, res) => {
  const { content } = req.body;
  
  if (!content || content.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Comment content is required'
    });
  }

  const suggestion = await Suggestion.findById(req.params.id);
  
  if (!suggestion) {
    return res.status(404).json({
      success: false,
      message: 'Suggestion not found'
    });
  }

  suggestion.comments.push({
    user: req.user._id,
    content: content.trim()
  });

  await suggestion.save();

  res.json({
    success: true,
    message: 'Comment added successfully'
  });
});

export const getSuggestionCategories = asyncHandler(async (req, res) => {
  const categories = await Suggestion.distinct('category', { isActive: true });
  
  res.json({
    success: true,
    data: categories
  });
});

export const getSuggestionTypes = asyncHandler(async (req, res) => {
  const types = await Suggestion.distinct('type', { isActive: true });
  
  res.json({
    success: true,
    data: types
  });
});

export const getFeaturedSuggestions = asyncHandler(async (req, res) => {
  const suggestions = await Suggestion.find({ 
    isActive: true, 
    isFeatured: true 
  })
    .populate('author', 'name avatar')
    .sort({ createdAt: -1 })
    .limit(6);

  res.json({
    success: true,
    data: suggestions
  });
});
