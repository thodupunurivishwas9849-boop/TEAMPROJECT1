import express from 'express';
import { 
  getAllDiets, 
  getDietById, 
  createDiet, 
  updateDiet, 
  deleteDiet, 
  rateDiet,
  getDietCategories,
  calculateCalories
} from '../controllers/dietController.js';
import { authenticateToken } from '../middleware/auth.js';
import { requireUser } from '../middleware/roleGuard.js';
import { body } from 'express-validator';
import multer from 'multer';
import path from 'path';

const router = express.Router();

// Configure multer for diet image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/diets/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'diet-' + uniqueSuffix + path.extname(file.originalname));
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
const dietValidation = [
  body('title')
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Title must be between 3 and 100 characters'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters'),
  body('category')
    .isIn(['weight_loss', 'muscle_gain', 'maintenance', 'keto', 'paleo', 'vegan', 'vegetarian', 'mediterranean', 'low_carb', 'high_protein'])
    .withMessage('Invalid diet category'),
  body('difficulty')
    .isIn(['easy', 'moderate', 'challenging'])
    .withMessage('Invalid difficulty level'),
  body('duration')
    .isInt({ min: 1, max: 365 })
    .withMessage('Duration must be between 1 and 365 days'),
  body('targetCalories.min')
    .isInt({ min: 800 })
    .withMessage('Minimum calories must be at least 800'),
  body('targetCalories.max')
    .isInt({ max: 5000 })
    .withMessage('Maximum calories cannot exceed 5000')
];

const ratingValidation = [
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5')
];

const caloriesValidation = [
  body('age')
    .isInt({ min: 13, max: 120 })
    .withMessage('Age must be between 13 and 120'),
  body('weight')
    .isFloat({ min: 20, max: 300 })
    .withMessage('Weight must be between 20 and 300 kg'),
  body('height')
    .isFloat({ min: 100, max: 250 })
    .withMessage('Height must be between 100 and 250 cm'),
  body('gender')
    .isIn(['male', 'female'])
    .withMessage('Gender must be male or female'),
  body('activityLevel')
    .isIn(['sedentary', 'light', 'moderate', 'active', 'very_active'])
    .withMessage('Invalid activity level'),
  body('goal')
    .isIn(['weight_loss', 'muscle_gain', 'maintenance'])
    .withMessage('Invalid goal')
];

// Public routes
router.get('/', getAllDiets);
router.get('/categories', getDietCategories);
router.get('/:id', getDietById);
router.post('/calculate-calories', caloriesValidation, calculateCalories);

// Protected routes
router.use(authenticateToken);
router.use(requireUser);

router.post('/', upload.single('image'), dietValidation, createDiet);
router.put('/:id', upload.single('image'), dietValidation, updateDiet);
router.delete('/:id', deleteDiet);
router.post('/:id/rate', ratingValidation, rateDiet);

export default router;
