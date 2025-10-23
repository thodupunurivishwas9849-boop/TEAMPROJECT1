import express from 'express';
import { 
  getAllRecipes, 
  getRecipeById, 
  createRecipe, 
  updateRecipe, 
  deleteRecipe, 
  rateRecipe,
  getRecipeCategories,
  getCuisines,
  getDietaryTags,
  getUserRecipes
} from '../controllers/recipeController.js';
import { authenticateToken } from '../middleware/auth.js';
import { requireUser } from '../middleware/roleGuard.js';
import { body } from 'express-validator';
import multer from 'multer';
import path from 'path';

const router = express.Router();

// Configure multer for recipe image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/recipes/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'recipe-' + uniqueSuffix + path.extname(file.originalname));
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
const recipeValidation = [
  body('title')
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Title must be between 3 and 100 characters'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters'),
  body('category')
    .isIn(['breakfast', 'lunch', 'dinner', 'snack', 'dessert', 'smoothie', 'salad', 'soup', 'appetizer', 'side_dish'])
    .withMessage('Invalid recipe category'),
  body('difficulty')
    .isIn(['easy', 'moderate', 'hard'])
    .withMessage('Invalid difficulty level'),
  body('prepTime')
    .isInt({ min: 1, max: 480 })
    .withMessage('Prep time must be between 1 and 480 minutes'),
  body('cookTime')
    .isInt({ min: 0, max: 480 })
    .withMessage('Cook time must be between 0 and 480 minutes'),
  body('servings')
    .isInt({ min: 1, max: 20 })
    .withMessage('Servings must be between 1 and 20')
];

const ratingValidation = [
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),
  body('comment')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Comment cannot exceed 500 characters')
];

// Public routes
router.get('/', getAllRecipes);
router.get('/categories', getRecipeCategories);
router.get('/cuisines', getCuisines);
router.get('/dietary-tags', getDietaryTags);
router.get('/:id', getRecipeById);

// Protected routes
router.use(authenticateToken);
router.use(requireUser);

router.get('/user/my-recipes', getUserRecipes);
router.post('/', upload.single('image'), recipeValidation, createRecipe);
router.put('/:id', upload.single('image'), recipeValidation, updateRecipe);
router.delete('/:id', deleteRecipe);
router.post('/:id/rate', ratingValidation, rateRecipe);

export default router;
