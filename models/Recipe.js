import mongoose from 'mongoose';

const recipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Recipe title is required'],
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
    enum: ['breakfast', 'lunch', 'dinner', 'snack', 'dessert', 'smoothie', 'salad', 'soup', 'appetizer', 'side_dish']
  },
  cuisine: {
    type: String,
    enum: ['italian', 'mexican', 'asian', 'mediterranean', 'indian', 'american', 'french', 'thai', 'chinese', 'japanese', 'other']
  },
  difficulty: {
    type: String,
    required: [true, 'Difficulty level is required'],
    enum: ['easy', 'moderate', 'hard']
  },
  prepTime: {
    type: Number,
    required: [true, 'Prep time is required'],
    min: [1, 'Prep time must be at least 1 minute'],
    max: [480, 'Prep time cannot exceed 480 minutes']
  },
  cookTime: {
    type: Number,
    required: [true, 'Cook time is required'],
    min: [0, 'Cook time cannot be negative'],
    max: [480, 'Cook time cannot exceed 480 minutes']
  },
  servings: {
    type: Number,
    required: [true, 'Servings is required'],
    min: [1, 'Servings must be at least 1'],
    max: [20, 'Servings cannot exceed 20']
  },
  ingredients: [{
    name: {
      type: String,
      required: true
    },
    amount: {
      type: String,
      required: true
    },
    unit: String,
    notes: String
  }],
  instructions: [{
    step: {
      type: Number,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    duration: Number,
    temperature: String
  }],
  nutrition: {
    calories: {
      type: Number,
      min: [0, 'Calories cannot be negative']
    },
    protein: {
      type: Number,
      min: [0, 'Protein cannot be negative']
    },
    carbs: {
      type: Number,
      min: [0, 'Carbs cannot be negative']
    },
    fat: {
      type: Number,
      min: [0, 'Fat cannot be negative']
    },
    fiber: {
      type: Number,
      min: [0, 'Fiber cannot be negative']
    },
    sugar: {
      type: Number,
      min: [0, 'Sugar cannot be negative']
    },
    sodium: {
      type: Number,
      min: [0, 'Sodium cannot be negative']
    }
  },
  dietaryTags: [{
    type: String,
    enum: ['gluten_free', 'dairy_free', 'nut_free', 'soy_free', 'egg_free', 'shellfish_free', 'vegetarian', 'vegan', 'keto', 'paleo', 'low_carb', 'high_protein', 'low_fat', 'low_sodium']
  }],
  equipment: [String],
  tips: [String],
  image: {
    type: String,
    default: '/images/recipe-default.jpg'
  },
  videoUrl: String,
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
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
  },
  reviews: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    comment: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Index for better search performance
recipeSchema.index({ title: 'text', description: 'text', tags: 'text' });
recipeSchema.index({ category: 1, difficulty: 1 });
recipeSchema.index({ author: 1 });

export default mongoose.model('Recipe', recipeSchema);
