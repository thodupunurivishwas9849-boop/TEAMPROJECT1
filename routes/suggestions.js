import express from 'express';
import { 
  getAllSuggestions, 
  getSuggestionById, 
  createSuggestion, 
  updateSuggestion, 
  deleteSuggestion, 
  likeSuggestion,
  dislikeSuggestion,
  addComment,
  getSuggestionCategories,
  getSuggestionTypes,
  getFeaturedSuggestions
} from '../controllers/suggestionController.js';
import { authenticateToken } from '../middleware/auth.js';
import { requireUser } from '../middleware/roleGuard.js';
import { body } from 'express-validator';
import multer from 'multer';
import path from 'path';

const router = express.Router();

// Configure multer for suggestion image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/suggestions/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'suggestion-' + uniqueSuffix + path.extname(file.originalname));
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
const suggestionValidation = [
  body('title')
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Title must be between 3 and 100 characters'),
  body('content')
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Content must be between 10 and 2000 characters'),
  body('category')
    .isIn(['fitness', 'nutrition', 'wellness', 'motivation', 'tips', 'lifestyle', 'health', 'mindfulness'])
    .withMessage('Invalid suggestion category'),
  body('type')
    .isIn(['tip', 'advice', 'warning', 'motivation', 'fact', 'myth_busting', 'recipe', 'exercise'])
    .withMessage('Invalid suggestion type'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high', 'urgent'])
    .withMessage('Invalid priority level'),
  body('targetAudience')
    .optional()
    .isIn(['all', 'beginner', 'intermediate', 'advanced', 'weight_loss', 'muscle_gain', 'general_fitness'])
    .withMessage('Invalid target audience')
];

const commentValidation = [
  body('content')
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Comment must be between 1 and 500 characters')
];

// Public routes
router.get('/', getAllSuggestions);
router.get('/categories', getSuggestionCategories);
router.get('/types', getSuggestionTypes);
router.get('/featured', getFeaturedSuggestions);
router.get('/:id', getSuggestionById);

// Protected routes
router.use(authenticateToken);
router.use(requireUser);

router.post('/', upload.single('image'), suggestionValidation, createSuggestion);
router.put('/:id', upload.single('image'), suggestionValidation, updateSuggestion);
router.delete('/:id', deleteSuggestion);
router.post('/:id/like', likeSuggestion);
router.post('/:id/dislike', dislikeSuggestion);
router.post('/:id/comments', commentValidation, addComment);

export default router;
