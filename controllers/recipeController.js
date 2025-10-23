import Recipe from '../models/Recipe.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { validationResult } from 'express-validator';

export const getAllRecipes = asyncHandler(async (req, res) => {
  // Sample recipes data
  const sampleRecipes = [
    {
      _id: '1',
      title: 'Quinoa Buddha Bowl',
      description: 'A nutritious and colorful bowl packed with quinoa, roasted vegetables, and tahini dressing.',
      category: 'lunch',
      difficulty: 'easy',
      cuisine: 'mediterranean',
      dietaryTags: ['vegetarian', 'gluten_free', 'vegan'],
      prepTime: 15,
      cookTime: 25,
      servings: 2,
      nutrition: {
        calories: 420,
        protein: 16,
        carbs: 58,
        fat: 12,
        fiber: 8
      },
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM0Q0FGNTUiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      ingredients: [
        '1 cup quinoa',
        '2 cups mixed vegetables',
        '1 avocado',
        '2 tbsp tahini',
        '1 lemon',
        'Salt and pepper to taste'
      ],
      instructions: [
        'Cook quinoa according to package instructions',
        'Roast vegetables in the oven at 400°F for 20 minutes',
        'Prepare tahini dressing with lemon juice',
        'Assemble bowl with quinoa, vegetables, and avocado',
        'Drizzle with tahini dressing and serve'
      ],
      rating: { average: 4.6, count: 89 }
    },
    {
      _id: '2',
      title: 'Grilled Salmon with Herbs',
      description: 'Perfectly grilled salmon fillet with fresh herbs and lemon, served with roasted asparagus.',
      category: 'dinner',
      difficulty: 'intermediate',
      cuisine: 'american',
      dietaryTags: ['gluten_free', 'keto', 'paleo'],
      prepTime: 10,
      cookTime: 15,
      servings: 4,
      nutrition: {
        calories: 320,
        protein: 35,
        carbs: 8,
        fat: 18,
        fiber: 3
      },
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiNGRjk5MzMiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      ingredients: [
        '4 salmon fillets (6 oz each)',
        '2 tbsp olive oil',
        '2 tbsp fresh dill',
        '2 tbsp fresh parsley',
        '1 lemon',
        '1 lb asparagus',
        'Salt and pepper to taste'
      ],
      instructions: [
        'Preheat grill to medium-high heat',
        'Season salmon with herbs, salt, and pepper',
        'Grill salmon for 4-5 minutes per side',
        'Roast asparagus with olive oil and lemon',
        'Serve salmon over asparagus with lemon wedges'
      ],
      rating: { average: 4.8, count: 156 }
    },
    {
      _id: '3',
      title: 'Green Smoothie Bowl',
      description: 'A refreshing and energizing smoothie bowl packed with spinach, banana, and tropical fruits.',
      category: 'breakfast',
      difficulty: 'easy',
      cuisine: 'healthy',
      dietaryTags: ['vegan', 'gluten_free', 'raw'],
      prepTime: 10,
      cookTime: 0,
      servings: 1,
      nutrition: {
        calories: 280,
        protein: 8,
        carbs: 65,
        fat: 6,
        fiber: 12
      },
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM5OEM0MDAiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      ingredients: [
        '2 cups fresh spinach',
        '1 frozen banana',
        '1/2 cup mango chunks',
        '1/2 cup pineapple chunks',
        '1/2 cup coconut milk',
        '1 tbsp chia seeds',
        'Granola for topping'
      ],
      instructions: [
        'Blend spinach, banana, and coconut milk until smooth',
        'Add mango and pineapple, blend again',
        'Pour into a bowl',
        'Top with chia seeds and granola',
        'Serve immediately'
      ],
      rating: { average: 4.4, count: 73 }
    },
    {
      _id: '4',
      title: 'Chicken Stir-Fry',
      description: 'Quick and healthy chicken stir-fry with colorful vegetables and a savory sauce.',
      category: 'dinner',
      difficulty: 'easy',
      cuisine: 'asian',
      dietaryTags: ['gluten_free', 'low_carb'],
      prepTime: 15,
      cookTime: 10,
      servings: 4,
      nutrition: {
        calories: 250,
        protein: 28,
        carbs: 12,
        fat: 8,
        fiber: 4
      },
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM2NjdFRUEiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      ingredients: [
        '1 lb chicken breast, sliced',
        '2 cups mixed vegetables',
        '3 cloves garlic, minced',
        '1 tbsp ginger, grated',
        '3 tbsp soy sauce',
        '2 tbsp sesame oil',
        '1 tbsp honey',
        '2 green onions, chopped'
      ],
      instructions: [
        'Heat sesame oil in a large pan over high heat',
        'Add chicken and cook until golden brown',
        'Add garlic and ginger, cook for 1 minute',
        'Add vegetables and stir-fry for 3-4 minutes',
        'Mix soy sauce and honey, add to pan',
        'Toss everything together and serve hot'
      ],
      rating: { average: 4.5, count: 112 }
    }
  ];

  res.render('recipes', {
    title: 'Recipes - FitLife',
    user: req.user || null,
    recipes: sampleRecipes,
    pagination: {
      page: 1,
      pages: 1,
      total: sampleRecipes.length,
      hasNext: false,
      hasPrev: false
    },
    filters: {
      category: req.query.category || '',
      difficulty: req.query.difficulty || '',
      cuisine: req.query.cuisine || '',
      dietaryTag: req.query.dietaryTag || '',
      maxCalories: req.query.maxCalories || '',
      search: req.query.search || ''
    }
  });
});

export const getRecipeById = asyncHandler(async (req, res) => {
  // Sample recipes data (same as in getAllRecipes)
  const sampleRecipes = [
    {
      _id: '1',
      title: 'Quinoa Buddha Bowl',
      description: 'A nutritious and colorful bowl packed with quinoa, roasted vegetables, and tahini dressing.',
      category: 'lunch',
      difficulty: 'easy',
      cuisine: 'mediterranean',
      dietaryTags: ['vegetarian', 'gluten_free', 'vegan'],
      prepTime: 15,
      cookTime: 25,
      servings: 2,
      nutrition: {
        calories: 420,
        protein: 16,
        carbs: 58,
        fat: 12,
        fiber: 8
      },
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM0Q0FGNTUiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      ingredients: [
        '1 cup quinoa',
        '2 cups mixed vegetables',
        '1 avocado',
        '2 tbsp tahini',
        '1 lemon',
        'Salt and pepper to taste'
      ],
      instructions: [
        'Cook quinoa according to package instructions',
        'Roast vegetables in the oven at 400°F for 20 minutes',
        'Prepare tahini dressing with lemon juice',
        'Assemble bowl with quinoa, vegetables, and avocado',
        'Drizzle with tahini dressing and serve'
      ],
      rating: { average: 4.6, count: 89 }
    },
    {
      _id: '2',
      title: 'Grilled Salmon with Herbs',
      description: 'Perfectly grilled salmon fillet with fresh herbs and lemon, served with roasted asparagus.',
      category: 'dinner',
      difficulty: 'intermediate',
      cuisine: 'american',
      dietaryTags: ['gluten_free', 'keto', 'paleo'],
      prepTime: 10,
      cookTime: 15,
      servings: 4,
      nutrition: {
        calories: 320,
        protein: 35,
        carbs: 8,
        fat: 18,
        fiber: 3
      },
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiNGRjk5MzMiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      ingredients: [
        '4 salmon fillets (6 oz each)',
        '2 tbsp olive oil',
        '2 tbsp fresh dill',
        '2 tbsp fresh parsley',
        '1 lemon',
        '1 lb asparagus',
        'Salt and pepper to taste'
      ],
      instructions: [
        'Preheat grill to medium-high heat',
        'Season salmon with herbs, salt, and pepper',
        'Grill salmon for 4-5 minutes per side',
        'Roast asparagus with olive oil and lemon',
        'Serve salmon over asparagus with lemon wedges'
      ],
      rating: { average: 4.8, count: 156 }
    },
    {
      _id: '3',
      title: 'Green Smoothie Bowl',
      description: 'A refreshing and energizing smoothie bowl packed with spinach, banana, and tropical fruits.',
      category: 'breakfast',
      difficulty: 'easy',
      cuisine: 'healthy',
      dietaryTags: ['vegan', 'gluten_free', 'raw'],
      prepTime: 10,
      cookTime: 0,
      servings: 1,
      nutrition: {
        calories: 280,
        protein: 8,
        carbs: 65,
        fat: 6,
        fiber: 12
      },
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM5OEM0MDAiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      ingredients: [
        '2 cups fresh spinach',
        '1 frozen banana',
        '1/2 cup mango chunks',
        '1/2 cup pineapple chunks',
        '1/2 cup coconut milk',
        '1 tbsp chia seeds',
        'Granola for topping'
      ],
      instructions: [
        'Blend spinach, banana, and coconut milk until smooth',
        'Add mango and pineapple, blend again',
        'Pour into a bowl',
        'Top with chia seeds and granola',
        'Serve immediately'
      ],
      rating: { average: 4.4, count: 73 }
    },
    {
      _id: '4',
      title: 'Chicken Stir-Fry',
      description: 'Quick and healthy chicken stir-fry with colorful vegetables and a savory sauce.',
      category: 'dinner',
      difficulty: 'easy',
      cuisine: 'asian',
      dietaryTags: ['gluten_free', 'low_carb'],
      prepTime: 15,
      cookTime: 10,
      servings: 4,
      nutrition: {
        calories: 250,
        protein: 28,
        carbs: 12,
        fat: 8,
        fiber: 4
      },
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM2NjdFRUEiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      ingredients: [
        '1 lb chicken breast, sliced',
        '2 cups mixed vegetables',
        '3 cloves garlic, minced',
        '1 tbsp ginger, grated',
        '3 tbsp soy sauce',
        '2 tbsp sesame oil',
        '1 tbsp honey',
        '2 green onions, chopped'
      ],
      instructions: [
        'Heat sesame oil in a large pan over high heat',
        'Add chicken and cook until golden brown',
        'Add garlic and ginger, cook for 1 minute',
        'Add vegetables and stir-fry for 3-4 minutes',
        'Mix soy sauce and honey, add to pan',
        'Toss everything together and serve hot'
      ],
      rating: { average: 4.5, count: 112 }
    }
  ];

  // Find the recipe by ID from sample data
  const recipe = sampleRecipes.find(r => r._id === req.params.id);

  if (!recipe) {
    return res.status(404).render('404', {
      title: 'Not Found - FitLife',
      user: req.user || null,
      message: 'Recipe not found'
    });
  }

  res.render('recipe-detail', {
    title: `${recipe.title} - FitLife`,
    user: req.user || null,
    recipe,
    req
  });
});

export const createRecipe = asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  const recipeData = {
    ...req.body,
    author: req.user._id,
    ingredients: req.body.ingredients ? JSON.parse(req.body.ingredients) : [],
    instructions: req.body.instructions ? JSON.parse(req.body.instructions) : [],
    dietaryTags: req.body.dietaryTags ? req.body.dietaryTags.split(',').map(t => t.trim()) : [],
    equipment: req.body.equipment ? req.body.equipment.split(',').map(e => e.trim()) : [],
    tips: req.body.tips ? req.body.tips.split(',').map(t => t.trim()) : [],
    tags: req.body.tags ? req.body.tags.split(',').map(t => t.trim()) : []
  };

  if (req.file) {
    recipeData.image = `/uploads/recipes/${req.file.filename}`;
  }

  const recipe = await Recipe.create(recipeData);

  res.status(201).json({
    success: true,
    data: recipe
  });
});

export const updateRecipe = asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  const recipe = await Recipe.findById(req.params.id);
  
  if (!recipe) {
    return res.status(404).json({
      success: false,
      message: 'Recipe not found'
    });
  }

  // Check if user is author or admin
  if (recipe.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to update this recipe'
    });
  }

  const updateData = { ...req.body };
  
  if (req.body.ingredients) {
    updateData.ingredients = JSON.parse(req.body.ingredients);
  }
  
  if (req.body.instructions) {
    updateData.instructions = JSON.parse(req.body.instructions);
  }
  
  if (req.body.dietaryTags) {
    updateData.dietaryTags = req.body.dietaryTags.split(',').map(t => t.trim());
  }
  
  if (req.body.equipment) {
    updateData.equipment = req.body.equipment.split(',').map(e => e.trim());
  }
  
  if (req.body.tips) {
    updateData.tips = req.body.tips.split(',').map(t => t.trim());
  }
  
  if (req.body.tags) {
    updateData.tags = req.body.tags.split(',').map(t => t.trim());
  }

  if (req.file) {
    updateData.image = `/uploads/recipes/${req.file.filename}`;
  }

  const updatedRecipe = await Recipe.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true, runValidators: true }
  );

  res.json({
    success: true,
    data: updatedRecipe
  });
});

export const deleteRecipe = asyncHandler(async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);
  
  if (!recipe) {
    return res.status(404).json({
      success: false,
      message: 'Recipe not found'
    });
  }

  // Check if user is author or admin
  if (recipe.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to delete this recipe'
    });
  }

  await Recipe.findByIdAndUpdate(req.params.id, { isActive: false });

  res.json({
    success: true,
    message: 'Recipe deleted successfully'
  });
});

export const rateRecipe = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  
  if (rating < 1 || rating > 5) {
    return res.status(400).json({
      success: false,
      message: 'Rating must be between 1 and 5'
    });
  }

  const recipe = await Recipe.findById(req.params.id);
  
  if (!recipe) {
    return res.status(404).json({
      success: false,
      message: 'Recipe not found'
    });
  }

  // Check if user already reviewed
  const existingReview = recipe.reviews.find(review => 
    review.user.toString() === req.user._id.toString()
  );

  if (existingReview) {
    return res.status(400).json({
      success: false,
      message: 'You have already reviewed this recipe'
    });
  }

  // Add review
  recipe.reviews.push({
    user: req.user._id,
    rating,
    comment
  });

  // Update average rating
  const totalRating = recipe.reviews.reduce((sum, review) => sum + review.rating, 0);
  recipe.rating.average = totalRating / recipe.reviews.length;
  recipe.rating.count = recipe.reviews.length;

  await recipe.save();

  res.json({
    success: true,
    message: 'Review submitted successfully'
  });
});

export const getRecipeCategories = asyncHandler(async (req, res) => {
  const categories = await Recipe.distinct('category', { isActive: true });
  
  res.json({
    success: true,
    data: categories
  });
});

export const getCuisines = asyncHandler(async (req, res) => {
  const cuisines = await Recipe.distinct('cuisine', { isActive: true });
  
  res.json({
    success: true,
    data: cuisines
  });
});

export const getDietaryTags = asyncHandler(async (req, res) => {
  const dietaryTags = await Recipe.distinct('dietaryTags', { isActive: true });
  
  res.json({
    success: true,
    data: dietaryTags
  });
});

export const getUserRecipes = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const skip = (page - 1) * limit;

  const recipes = await Recipe.find({ 
    author: req.user._id, 
    isActive: true 
  })
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const total = await Recipe.countDocuments({ 
    author: req.user._id, 
    isActive: true 
  });

  res.json({
    success: true,
    count: recipes.length,
    total,
    page,
    pages: Math.ceil(total / limit),
    data: recipes
  });
});
