import mongoose from 'mongoose';

const dietSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Diet plan title is required'],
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
    enum: ['weight_loss', 'muscle_gain', 'maintenance', 'keto', 'paleo', 'vegan', 'vegetarian', 'mediterranean', 'low_carb', 'high_protein']
  },
  difficulty: {
    type: String,
    required: [true, 'Difficulty level is required'],
    enum: ['easy', 'moderate', 'challenging']
  },
  duration: {
    type: Number,
    required: [true, 'Duration is required'],
    min: [1, 'Duration must be at least 1 day'],
    max: [365, 'Duration cannot exceed 365 days']
  },
  targetCalories: {
    min: {
      type: Number,
      required: true,
      min: [800, 'Minimum calories must be at least 800']
    },
    max: {
      type: Number,
      required: true,
      max: [5000, 'Maximum calories cannot exceed 5000']
    }
  },
  macronutrients: {
    protein: {
      min: { type: Number, min: 0 },
      max: { type: Number, max: 100 }
    },
    carbs: {
      min: { type: Number, min: 0 },
      max: { type: Number, max: 100 }
    },
    fat: {
      min: { type: Number, min: 0 },
      max: { type: Number, max: 100 }
    }
  },
  meals: [{
    name: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: ['breakfast', 'lunch', 'dinner', 'snack'],
      required: true
    },
    calories: {
      type: Number,
      required: true,
      min: [0, 'Calories cannot be negative']
    },
    ingredients: [{
      name: String,
      amount: String,
      calories: Number,
      protein: Number,
      carbs: Number,
      fat: Number
    }],
    instructions: [String],
    prepTime: {
      type: Number,
      default: 15
    },
    cookTime: {
      type: Number,
      default: 30
    },
    servings: {
      type: Number,
      default: 1
    },
    image: String
  }],
  restrictions: [{
    type: String,
    enum: ['gluten_free', 'dairy_free', 'nut_free', 'soy_free', 'egg_free', 'shellfish_free', 'vegetarian', 'vegan', 'halal', 'kosher']
  }],
  benefits: [{
    type: String,
    enum: ['weight_loss', 'muscle_gain', 'energy', 'digestion', 'heart_health', 'brain_function', 'immune_support', 'inflammation_reduction']
  }],
  image: {
    type: String,
    default: '/images/diet-default.jpg'
  },
  nutritionist: {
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
dietSchema.index({ title: 'text', description: 'text', tags: 'text' });
dietSchema.index({ category: 1, difficulty: 1 });

export default mongoose.model('Diet', dietSchema);
