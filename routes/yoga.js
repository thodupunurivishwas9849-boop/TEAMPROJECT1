import express from 'express';
import { 
  getAllYoga, 
  getYogaById, 
  createYoga, 
  updateYoga, 
  deleteYoga, 
  rateYoga,
  getYogaCategories,
  getYogaPoses,
  getMeditationTechniques,
  getYogaBenefits
} from '../controllers/yogaController.js';
import { authenticateToken } from '../middleware/auth.js';
import { requireUser } from '../middleware/roleGuard.js';
import { body } from 'express-validator';
import multer from 'multer';
import path from 'path';

const router = express.Router();

// Configure multer for yoga image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/yoga/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'yoga-' + uniqueSuffix + path.extname(file.originalname));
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
const yogaValidation = [
  body('title')
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Title must be between 3 and 100 characters'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters'),
  body('category')
    .isIn(['hatha', 'vinyasa', 'ashtanga', 'iyengar', 'bikram', 'yin', 'restorative', 'power', 'meditation'])
    .withMessage('Invalid yoga category'),
  body('difficulty')
    .isIn(['beginner', 'intermediate', 'advanced'])
    .withMessage('Invalid difficulty level'),
  body('duration')
    .isInt({ min: 5, max: 180 })
    .withMessage('Duration must be between 5 and 180 minutes')
];

const ratingValidation = [
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5')
];

// Public routes
router.get('/', getAllYoga);
router.get('/poses', getYogaPoses);
router.get('/meditation', getMeditationTechniques);
router.get('/benefits', getYogaBenefits);
router.get('/categories', getYogaCategories);
router.get('/:id', getYogaById);

// Protected routes
router.use(authenticateToken);
router.use(requireUser);

router.post('/', upload.single('image'), yogaValidation, createYoga);
router.put('/:id', upload.single('image'), yogaValidation, updateYoga);
router.delete('/:id', deleteYoga);
router.post('/:id/rate', ratingValidation, rateYoga);

export default router;
