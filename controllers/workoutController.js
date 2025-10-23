import Workout from '../models/Workout.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { validationResult } from 'express-validator';

export const getAllWorkouts = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const skip = (page - 1) * limit;

  // Build filter object
  const filter = { isActive: true };
  
  if (req.query.category) {
    filter.category = req.query.category;
  }
  
  if (req.query.difficulty) {
    filter.difficulty = req.query.difficulty;
  }
  
  if (req.query.muscleGroup) {
    filter.muscleGroups = req.query.muscleGroup;
  }
  
  if (req.query.search) {
    filter.$text = { $search: req.query.search };
  }

  const workouts = await Workout.find(filter)
    .populate('instructor', 'name avatar')
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const total = await Workout.countDocuments(filter);

  res.render('workout', {
    title: 'Workouts - FitLife',
    user: req.user || null,
    workouts,
    pagination: {
      page,
      pages: Math.ceil(total / limit),
      total,
      hasNext: page < Math.ceil(total / limit),
      hasPrev: page > 1
    },
    filters: {
      category: req.query.category || '',
      difficulty: req.query.difficulty || '',
      muscleGroup: req.query.muscleGroup || '',
      search: req.query.search || ''
    }
  });
});

export const getWorkoutById = asyncHandler(async (req, res) => {
  const workout = await Workout.findById(req.params.id)
    .populate('instructor', 'name avatar')
    .populate('rating');

  if (!workout || !workout.isActive) {
    return res.status(404).render('404', {
      title: 'Not Found - FitLife',
      user: req.user || null,
      message: 'Workout not found'
    });
  }

  res.render('workout-detail', {
    title: `${workout.title} - FitLife`,
    user: req.user || null,
    workout
  });
});

export const getExerciseDetail = asyncHandler(async (req, res) => {
  const exerciseSlug = req.params.exerciseSlug;
  
  // Sample exercise data with detailed instructions
  const exercises = {
    'brisk-walking': {
      title: 'Brisk Walking',
      description: 'Low-impact cardiovascular training that improves heart health and endurance',
      icon: 'fa-walking',
      duration: '25-30 min',
      intensity: 'Moderate',
      equipment: 'Comfortable walking shoes, water bottle',
      calories: '150-200 calories',
      benefits: [
        'Improves cardiovascular health',
        'Strengthens leg muscles',
        'Burns calories effectively',
        'Reduces stress and anxiety',
        'Low impact on joints'
      ],
      instructions: [
        {
          title: 'Warm-up (5 minutes)',
          description: 'Start with a slow, easy pace to prepare your body for the workout',
          tips: ['Walk at 50% of your normal pace', 'Focus on proper posture', 'Take deep breaths']
        },
        {
          title: 'Main Exercise (20-25 minutes)',
          description: 'Maintain a brisk pace where you can still hold a conversation but feel slightly breathless',
          tips: ['Keep your head up and shoulders back', 'Swing your arms naturally', 'Land on your heel and roll to your toe', 'Breathe rhythmically']
        },
        {
          title: 'Cool-down (5 minutes)',
          description: 'Gradually slow down your pace to allow your heart rate to return to normal',
          tips: ['Reduce speed gradually', 'Continue walking slowly', 'Stretch your leg muscles']
        }
      ],
      safetyTips: [
        'Wear comfortable, supportive shoes',
        'Stay hydrated throughout the walk',
        'Walk on even surfaces when possible',
        'Listen to your body and rest if needed',
        'Use proper walking technique to prevent injury'
      ]
    },
    'swimming': {
      title: 'Swimming',
      description: 'Joint-friendly full body exercise that works all major muscle groups',
      icon: 'fa-swimmer',
      duration: '15-20 min',
      intensity: 'Moderate-High',
      equipment: 'Swimsuit, goggles, swim cap (optional)',
      calories: '200-300 calories',
      benefits: [
        'Full body workout',
        'Low impact on joints',
        'Improves cardiovascular fitness',
        'Builds muscle strength',
        'Enhances flexibility'
      ],
      instructions: [
        {
          title: 'Warm-up (3-5 minutes)',
          description: 'Start with easy swimming strokes to warm up your muscles',
          tips: ['Begin with freestyle at slow pace', 'Focus on proper breathing', 'Gradually increase intensity']
        },
        {
          title: 'Main Exercise (10-15 minutes)',
          description: 'Swim at a moderate to high intensity, alternating between different strokes',
          tips: ['Use proper breathing technique', 'Maintain steady rhythm', 'Focus on form over speed', 'Alternate between freestyle and backstroke']
        },
        {
          title: 'Cool-down (2-3 minutes)',
          description: 'Finish with easy swimming or gentle water exercises',
          tips: ['Swim slowly', 'Focus on stretching movements', 'Allow heart rate to normalize']
        }
      ],
      safetyTips: [
        'Never swim alone',
        'Warm up before swimming',
        'Use proper breathing techniques',
        'Stay hydrated',
        'Know your limits and rest when needed'
      ]
    },
    'stationary-cycling': {
      title: 'Stationary Cycling',
      description: 'Controlled cycling at moderate intensity for cardiovascular fitness',
      icon: 'fa-bicycle',
      duration: '20 min',
      intensity: 'Moderate',
      equipment: 'Stationary bike, water bottle, towel',
      calories: '180-250 calories',
      benefits: [
        'Improves cardiovascular health',
        'Strengthens leg muscles',
        'Burns calories effectively',
        'Low impact exercise',
        'Can be done indoors'
      ],
      instructions: [
        {
          title: 'Setup (2 minutes)',
          description: 'Adjust the bike seat and handlebars to your comfort level',
          tips: ['Seat height should allow slight knee bend', 'Handlebars at comfortable reach', 'Test the resistance settings']
        },
        {
          title: 'Warm-up (3 minutes)',
          description: 'Start with easy pedaling to prepare your muscles',
          tips: ['Low resistance setting', 'Moderate pace', 'Focus on smooth pedaling']
        },
        {
          title: 'Main Exercise (15 minutes)',
          description: 'Cycle at moderate intensity with consistent effort',
          tips: ['Adjust seat height properly', 'Maintain steady cadence', 'Keep core engaged', 'Monitor heart rate']
        }
      ],
      safetyTips: [
        'Adjust seat height properly',
        'Start with low resistance',
        'Maintain good posture',
        'Keep core muscles engaged',
        'Stop if you feel dizzy or nauseous'
      ]
    },
    'push-ups': {
      title: 'Push-ups',
      description: 'Classic bodyweight exercise that strengthens chest, shoulders, and triceps',
      icon: 'fa-dumbbell',
      duration: '10-15 min',
      intensity: 'Moderate',
      equipment: 'None (bodyweight exercise)',
      calories: '100-150 calories',
      benefits: [
        'Strengthens chest muscles',
        'Builds shoulder strength',
        'Develops tricep muscles',
        'Improves core stability',
        'No equipment needed'
      ],
      instructions: [
        {
          title: 'Setup (1 minute)',
          description: 'Get into the proper starting position',
          tips: ['Start in plank position', 'Hands shoulder-width apart', 'Body in straight line', 'Engage core muscles']
        },
        {
          title: 'Main Exercise (8-12 minutes)',
          description: 'Perform push-ups with proper form',
          tips: ['Lower chest to ground', 'Keep body straight', 'Push up explosively', 'Breathe out on push up']
        },
        {
          title: 'Cool-down (2 minutes)',
          description: 'Stretch your chest and shoulder muscles',
          tips: ['Chest stretch against wall', 'Shoulder rolls', 'Arm circles', 'Deep breathing']
        }
      ],
      safetyTips: [
        'Keep your core engaged',
        'Don\'t let your hips sag',
        'Breathe properly',
        'Start with modified push-ups if needed',
        'Stop if you feel pain'
      ]
    },
    'squats': {
      title: 'Squats',
      description: 'Fundamental lower body exercise that targets glutes, quads, and hamstrings',
      icon: 'fa-running',
      duration: '10-15 min',
      intensity: 'Moderate',
      equipment: 'None (bodyweight exercise)',
      calories: '120-180 calories',
      benefits: [
        'Strengthens leg muscles',
        'Builds glute strength',
        'Improves balance',
        'Enhances mobility',
        'Functional movement'
      ],
      instructions: [
        {
          title: 'Setup (1 minute)',
          description: 'Stand with proper posture and positioning',
          tips: ['Feet shoulder-width apart', 'Toes slightly pointed out', 'Chest up', 'Core engaged']
        },
        {
          title: 'Main Exercise (8-12 minutes)',
          description: 'Perform squats with proper form',
          tips: ['Lower as if sitting in chair', 'Keep knees behind toes', 'Weight on heels', 'Drive through heels to stand']
        },
        {
          title: 'Cool-down (2 minutes)',
          description: 'Stretch your leg muscles',
          tips: ['Quad stretch', 'Hamstring stretch', 'Calf stretch', 'Hip flexor stretch']
        }
      ],
      safetyTips: [
        'Keep your knees behind your toes',
        'Don\'t let knees cave inward',
        'Keep your chest up',
        'Breathe properly',
        'Start with shallow squats if needed'
      ]
    },
    'stretching': {
      title: 'Stretching',
      description: 'Gentle stretching exercises to improve flexibility and reduce muscle tension',
      icon: 'fa-leaf',
      duration: '15-20 min',
      intensity: 'Low',
      equipment: 'Yoga mat (optional)',
      calories: '50-80 calories',
      benefits: [
        'Improves flexibility',
        'Reduces muscle tension',
        'Enhances mobility',
        'Promotes relaxation',
        'Prevents injury'
      ],
      instructions: [
        {
          title: 'Warm-up (2 minutes)',
          description: 'Gentle movements to prepare your body',
          tips: ['Neck rolls', 'Shoulder shrugs', 'Arm circles', 'Gentle torso twists']
        },
        {
          title: 'Main Stretches (12-15 minutes)',
          description: 'Hold each stretch for 30-60 seconds',
          tips: ['Don\'t bounce', 'Breathe deeply', 'Hold steady tension', 'Listen to your body']
        },
        {
          title: 'Relaxation (2-3 minutes)',
          description: 'Finish with deep breathing and relaxation',
          tips: ['Deep breathing', 'Body scan', 'Gentle movements', 'Mindful awareness']
        }
      ],
      safetyTips: [
        'Don\'t stretch cold muscles',
        'Never force a stretch',
        'Breathe deeply and slowly',
        'Stop if you feel sharp pain',
        'Hold stretches, don\'t bounce'
      ]
    }
  };

  const exercise = exercises[exerciseSlug];
  
  if (!exercise) {
    return res.status(404).render('404', {
      title: 'Exercise Not Found - FitLife',
      user: req.user || null,
      message: 'Exercise not found'
    });
  }

  res.render('exercise-detail', {
    title: `${exercise.title} - FitLife`,
    user: req.user || null,
    exercise
  });
});

export const createWorkout = asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  const workoutData = {
    ...req.body,
    instructor: req.user._id,
    exercises: req.body.exercises ? JSON.parse(req.body.exercises) : [],
    muscleGroups: req.body.muscleGroups ? req.body.muscleGroups.split(',').map(m => m.trim()) : [],
    equipment: req.body.equipment ? req.body.equipment.split(',').map(e => e.trim()) : [],
    tags: req.body.tags ? req.body.tags.split(',').map(t => t.trim()) : []
  };

  if (req.file) {
    workoutData.image = `/uploads/workouts/${req.file.filename}`;
  }

  const workout = await Workout.create(workoutData);

  res.status(201).json({
    success: true,
    data: workout
  });
});

export const updateWorkout = asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  const workout = await Workout.findById(req.params.id);
  
  if (!workout) {
    return res.status(404).json({
      success: false,
      message: 'Workout not found'
    });
  }

  // Check if user is instructor or admin
  if (workout.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to update this workout'
    });
  }

  const updateData = { ...req.body };
  
  if (req.body.exercises) {
    updateData.exercises = JSON.parse(req.body.exercises);
  }
  
  if (req.body.muscleGroups) {
    updateData.muscleGroups = req.body.muscleGroups.split(',').map(m => m.trim());
  }
  
  if (req.body.equipment) {
    updateData.equipment = req.body.equipment.split(',').map(e => e.trim());
  }
  
  if (req.body.tags) {
    updateData.tags = req.body.tags.split(',').map(t => t.trim());
  }

  if (req.file) {
    updateData.image = `/uploads/workouts/${req.file.filename}`;
  }

  const updatedWorkout = await Workout.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true, runValidators: true }
  );

  res.json({
    success: true,
    data: updatedWorkout
  });
});

export const deleteWorkout = asyncHandler(async (req, res) => {
  const workout = await Workout.findById(req.params.id);
  
  if (!workout) {
    return res.status(404).json({
      success: false,
      message: 'Workout not found'
    });
  }

  // Check if user is instructor or admin
  if (workout.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to delete this workout'
    });
  }

  await Workout.findByIdAndUpdate(req.params.id, { isActive: false });

  res.json({
    success: true,
    message: 'Workout deleted successfully'
  });
});

export const rateWorkout = asyncHandler(async (req, res) => {
  const { rating } = req.body;
  
  if (rating < 1 || rating > 5) {
    return res.status(400).json({
      success: false,
      message: 'Rating must be between 1 and 5'
    });
  }

  const workout = await Workout.findById(req.params.id);
  
  if (!workout) {
    return res.status(404).json({
      success: false,
      message: 'Workout not found'
    });
  }

  // Update rating
  const newAverage = ((workout.rating.average * workout.rating.count) + rating) / (workout.rating.count + 1);
  
  await Workout.findByIdAndUpdate(req.params.id, {
    'rating.average': newAverage,
    'rating.count': workout.rating.count + 1
  });

  res.json({
    success: true,
    message: 'Rating submitted successfully'
  });
});

export const getWorkoutCategories = asyncHandler(async (req, res) => {
  const categories = await Workout.distinct('category', { isActive: true });
  
  res.json({
    success: true,
    data: categories
  });
});

export const getMuscleGroups = asyncHandler(async (req, res) => {
  const muscleGroups = await Workout.distinct('muscleGroups', { isActive: true });
  
  res.json({
    success: true,
    data: muscleGroups
  });
});
