import mongoose from 'mongoose';

const yogaSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Yoga title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['hatha', 'vinyasa', 'ashtanga', 'iyengar', 'bikram', 'yin', 'restorative', 'power', 'meditation']
  },
  difficulty: {
    type: String,
    required: [true, 'Difficulty level is required'],
    enum: ['beginner', 'intermediate', 'advanced']
  },
  duration: {
    type: Number,
    required: [true, 'Duration is required'],
    min: [5, 'Duration must be at least 5 minutes'],
    max: [180, 'Duration cannot exceed 180 minutes']
  },
  poses: [{
    name: {
      type: String,
      required: true
    },
    description: String,
    duration: {
      type: Number,
      default: 30
    },
    instructions: [String],
    benefits: [String],
    image: String
  }],
  benefits: [{
    type: String,
    enum: ['flexibility', 'strength', 'balance', 'stress_relief', 'mindfulness', 'posture', 'breathing', 'circulation']
  }],
  equipment: [{
    type: String,
    enum: ['mat', 'blocks', 'strap', 'bolster', 'blanket', 'none']
  }],
  image: {
    type: String,
    default: '/images/yoga-default.jpg'
  },
  videoUrl: String,
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  tags: [String],
  isActive: {
    type: Boolean,
    default: true
  },
  rating: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  }
}, {
  timestamps: true
});

// Index for better search performance
yogaSchema.index({ title: 'text', description: 'text', tags: 'text' });
yogaSchema.index({ category: 1, difficulty: 1 });

export default mongoose.model('Yoga', yogaSchema);
