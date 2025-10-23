import mongoose from 'mongoose';

const workoutSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Workout title is required'],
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
    enum: ['cardio', 'strength', 'hiit', 'pilates', 'crossfit', 'bodyweight', 'weightlifting', 'functional', 'sports']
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
  exercises: [{
    name: {
      type: String,
      required: true
    },
    description: String,
    sets: {
      type: Number,
      default: 1
    },
    reps: {
      type: Number,
      default: 1
    },
    duration: {
      type: Number,
      default: 30
    },
    restTime: {
      type: Number,
      default: 30
    },
    instructions: [String],
    muscleGroups: [{
      type: String,
      enum: ['chest', 'back', 'shoulders', 'arms', 'legs', 'core', 'glutes', 'cardio']
    }],
    equipment: [{
      type: String,
      enum: ['dumbbells', 'barbell', 'kettlebell', 'resistance_bands', 'bodyweight', 'machine', 'none']
    }],
    image: String,
    videoUrl: String
  }],
  muscleGroups: [{
    type: String,
    enum: ['chest', 'back', 'shoulders', 'arms', 'legs', 'core', 'glutes', 'cardio', 'full_body']
  }],
  equipment: [{
    type: String,
    enum: ['dumbbells', 'barbell', 'kettlebell', 'resistance_bands', 'bodyweight', 'machine', 'none']
  }],
  calories: {
    type: Number,
    min: [0, 'Calories cannot be negative']
  },
  image: {
    type: String,
    default: '/images/workout-default.jpg'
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
workoutSchema.index({ title: 'text', description: 'text', tags: 'text' });
workoutSchema.index({ category: 1, difficulty: 1 });

export default mongoose.model('Workout', workoutSchema);
