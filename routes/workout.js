import express from 'express';
import { 
  getAllWorkouts, 
  getWorkoutById, 
  getExerciseDetail,
  createWorkout, 
  updateWorkout, 
  deleteWorkout, 
  rateWorkout,
  getWorkoutCategories,
  getMuscleGroups
} from '../controllers/workoutController.js';
import { authenticateToken } from '../middleware/auth.js';
import { requireUser } from '../middleware/roleGuard.js';
import { body } from 'express-validator';
import multer from 'multer';
import path from 'path';

const router = express.Router();

// Configure multer for workout image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/workouts/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'workout-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// Validation rules
const workoutValidation = [
  body('title')
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Title must be between 3 and 100 characters'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters'),
  body('category')
    .isIn(['cardio', 'strength', 'hiit', 'pilates', 'crossfit', 'bodyweight', 'weightlifting', 'functional', 'sports'])
    .withMessage('Invalid workout category'),
  body('difficulty')
    .isIn(['beginner', 'intermediate', 'advanced'])
    .withMessage('Invalid difficulty level'),
  body('duration')
    .isInt({ min: 5, max: 180 })
    .withMessage('Duration must be between 5 and 180 minutes'),
  body('calories')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Calories cannot be negative')
];

const ratingValidation = [
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5')
];

// Public routes
router.get('/', getAllWorkouts);
router.get('/categories', getWorkoutCategories);
router.get('/muscle-groups', getMuscleGroups);
router.get('/exercise-details/:exerciseSlug', getExerciseDetail);
router.get('/:id', getWorkoutById);

// Protected routes
router.use(authenticateToken);
router.use(requireUser);

router.post('/', upload.single('image'), workoutValidation, createWorkout);
router.put('/:id', upload.single('image'), workoutValidation, updateWorkout);
router.delete('/:id', deleteWorkout);
router.post('/:id/rate', ratingValidation, rateWorkout);

export default router;
