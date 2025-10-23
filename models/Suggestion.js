import mongoose from 'mongoose';

const suggestionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Suggestion title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  content: {
    type: String,
    required: [true, 'Content is required'],
    maxlength: [2000, 'Content cannot exceed 2000 characters']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['fitness', 'nutrition', 'wellness', 'motivation', 'tips', 'lifestyle', 'health', 'mindfulness']
  },
  type: {
    type: String,
    required: [true, 'Type is required'],
    enum: ['tip', 'advice', 'warning', 'motivation', 'fact', 'myth_busting', 'recipe', 'exercise']
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  targetAudience: {
    type: String,
    enum: ['all', 'beginner', 'intermediate', 'advanced', 'weight_loss', 'muscle_gain', 'general_fitness'],
    default: 'all'
  },
  tags: [String],
  image: String,
  videoUrl: String,
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  views: {
    type: Number,
    default: 0
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  dislikes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  comments: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    content: {
      type: String,
      required: true,
      maxlength: [500, 'Comment cannot exceed 500 characters']
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  relatedSuggestions: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Suggestion'
  }],
  scheduledDate: {
    type: Date
  },
  expiryDate: {
    type: Date
  }
}, {
  timestamps: true
});

// Index for better search performance
suggestionSchema.index({ title: 'text', content: 'text', tags: 'text' });
suggestionSchema.index({ category: 1, type: 1, priority: 1 });
suggestionSchema.index({ author: 1 });
suggestionSchema.index({ isFeatured: 1, isActive: 1 });

// Virtual for like count
suggestionSchema.virtual('likeCount').get(function() {
  return this.likes.length;
});

// Virtual for dislike count
suggestionSchema.virtual('dislikeCount').get(function() {
  return this.dislikes.length;
});

// Ensure virtual fields are serialized
suggestionSchema.set('toJSON', {
  virtuals: true
});

export default mongoose.model('Suggestion', suggestionSchema);
