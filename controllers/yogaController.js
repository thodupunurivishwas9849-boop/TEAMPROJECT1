import Yoga from '../models/Yoga.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { validationResult } from 'express-validator';

export const getAllYoga = asyncHandler(async (req, res) => {
  // Sample yoga sessions data
  const sampleYoga = [
    {
      _id: '1',
      title: 'Morning Flow Yoga',
      description: 'Start your day with an energizing flow that awakens your body and mind.',
      category: 'flow',
      difficulty: 'beginner',
      duration: 30,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM0Q0FGNTUiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      benefits: ['Energy Boost', 'Flexibility', 'Mental Clarity'],
      rating: { average: 4.5, count: 120 }
    },
    {
      _id: '2',
      title: 'Evening Relaxation Yoga',
      description: 'Wind down your day with calming poses that promote relaxation and better sleep.',
      category: 'restorative',
      difficulty: 'beginner',
      duration: 25,
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM2NjdFRUEiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg==',
      benefits: ['Stress Relief', 'Better Sleep', 'Relaxation'],
      rating: { average: 4.7, count: 98 }
    }
  ];

  res.render('yoga', {
    title: 'Yoga - FitLife',
    user: req.user || null,
    yoga: sampleYoga,
    pagination: {
      page: 1,
      pages: 1,
      total: sampleYoga.length,
      hasNext: false,
      hasPrev: false
    },
    filters: {
      category: req.query.category || '',
      difficulty: req.query.difficulty || '',
      search: req.query.search || ''
    }
  });
});

// New function for yoga poses
export const getYogaPoses = asyncHandler(async (req, res) => {
  const yogaPoses = [
    {
      _id: '1',
      name: 'Mountain Pose (Tadasana)',
      description: 'The foundation of all standing poses, Mountain Pose improves posture and balance.',
      difficulty: 'beginner',
      duration: '1-2 minutes',
      benefits: ['Improves posture', 'Strengthens legs', 'Increases awareness', 'Reduces back pain'],
      instructions: [
        'Stand with feet hip-width apart',
        'Distribute weight evenly on both feet',
        'Lengthen your spine and lift your chest',
        'Relax your shoulders and let arms hang naturally',
        'Breathe deeply and hold the pose'
      ],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM0Q0FGNTUiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg=='
    },
    {
      _id: '2',
      name: 'Downward-Facing Dog (Adho Mukha Svanasana)',
      description: 'A fundamental pose that stretches and strengthens the entire body.',
      difficulty: 'beginner',
      duration: '1-3 minutes',
      benefits: ['Stretches hamstrings', 'Strengthens arms and shoulders', 'Improves circulation', 'Calms the mind'],
      instructions: [
        'Start on hands and knees',
        'Spread fingers wide and press into palms',
        'Tuck toes and lift hips up and back',
        'Straighten legs as much as comfortable',
        'Keep spine long and breathe deeply'
      ],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM2NjdFRUEiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg=='
    },
    {
      _id: '3',
      name: 'Warrior I (Virabhadrasana I)',
      description: 'A powerful standing pose that builds strength and focus.',
      difficulty: 'intermediate',
      duration: '30 seconds - 1 minute',
      benefits: ['Strengthens legs and core', 'Opens chest and shoulders', 'Improves balance', 'Builds confidence'],
      instructions: [
        'Step one foot forward into a lunge',
        'Bend front knee to 90 degrees',
        'Keep back leg straight and strong',
        'Raise arms overhead and look up',
        'Hold and breathe deeply'
      ],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiNGRjk5MzMiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg=='
    },
    {
      _id: '4',
      name: 'Tree Pose (Vrksasana)',
      description: 'A balancing pose that improves focus and stability.',
      difficulty: 'beginner',
      duration: '30 seconds - 1 minute',
      benefits: ['Improves balance', 'Strengthens legs', 'Opens hips', 'Enhances concentration'],
      instructions: [
        'Stand on one leg',
        'Place sole of other foot on inner thigh',
        'Bring hands to prayer position at chest',
        'Focus on a fixed point',
        'Breathe and hold the pose'
      ],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM5OEM0MDAiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg=='
    },
    {
      _id: '5',
      name: 'Child\'s Pose (Balasana)',
      description: 'A restful pose that calms the mind and relieves stress.',
      difficulty: 'beginner',
      duration: '1-3 minutes',
      benefits: ['Relieves stress', 'Stretches back', 'Calms the mind', 'Restores energy'],
      instructions: [
        'Kneel on the floor',
        'Sit back on your heels',
        'Fold forward and rest forehead on mat',
        'Extend arms forward or alongside body',
        'Breathe deeply and relax'
      ],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM0Q0FGNTUiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg=='
    },
    {
      _id: '6',
      name: 'Cobra Pose (Bhujangasana)',
      description: 'A gentle backbend that strengthens the spine and opens the chest.',
      difficulty: 'beginner',
      duration: '15-30 seconds',
      benefits: ['Strengthens spine', 'Opens chest', 'Improves posture', 'Relieves back pain'],
      instructions: [
        'Lie face down on mat',
        'Place palms under shoulders',
        'Press tops of feet into mat',
        'Lift chest and head up',
        'Keep elbows close to body'
      ],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM2NjdFRUEiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg=='
    },
    {
      _id: '7',
      name: 'Bridge Pose (Setu Bandhasana)',
      description: 'A gentle backbend that strengthens the back and opens the chest.',
      difficulty: 'beginner',
      duration: '30 seconds - 1 minute',
      benefits: ['Strengthens back', 'Opens chest', 'Improves digestion', 'Relieves stress'],
      instructions: [
        'Lie on back with knees bent',
        'Place feet hip-width apart',
        'Press feet into floor and lift hips',
        'Interlace fingers under body',
        'Breathe and hold the pose'
      ],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiNGRjk5MzMiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA6LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg=='
    },
    {
      _id: '8',
      name: 'Triangle Pose (Trikonasana)',
      description: 'A standing pose that stretches and strengthens the entire body.',
      difficulty: 'intermediate',
      duration: '30 seconds - 1 minute',
      benefits: ['Stretches sides', 'Strengthens legs', 'Improves balance', 'Opens chest'],
      instructions: [
        'Stand with feet wide apart',
        'Turn one foot out 90 degrees',
        'Extend arms parallel to floor',
        'Reach forward and down to shin',
        'Extend other arm up and look up'
      ],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM5OEM0MDAiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg=='
    },
    {
      _id: '9',
      name: 'Corpse Pose (Savasana)',
      description: 'The final relaxation pose that allows the body to absorb the benefits of practice.',
      difficulty: 'beginner',
      duration: '5-10 minutes',
      benefits: ['Deep relaxation', 'Reduces stress', 'Improves sleep', 'Restores energy'],
      instructions: [
        'Lie flat on your back',
        'Let arms rest alongside body',
        'Close your eyes and relax',
        'Focus on your breathing',
        'Allow body to completely relax'
      ],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM0Q0FGNTUiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg=='
    }
  ];

  res.render('yoga-poses', {
    title: 'Yoga Poses - FitLife',
    user: req.user || null,
    poses: yogaPoses
  });
});

// New function for meditation techniques
export const getMeditationTechniques = asyncHandler(async (req, res) => {
  const meditationTechniques = [
    {
      _id: '1',
      name: 'Mindfulness Meditation',
      description: 'Focus on the present moment and observe thoughts without judgment.',
      duration: '10-20 minutes',
      difficulty: 'beginner',
      steps: [
        'Find a quiet, comfortable place to sit',
        'Close your eyes and take deep breaths',
        'Focus on your breathing - feel the air entering and leaving',
        'When thoughts arise, acknowledge them without judgment',
        'Gently return focus to your breathing',
        'Continue for your chosen duration',
        'Slowly open your eyes and return to awareness'
      ],
      benefits: ['Reduces stress', 'Improves focus', 'Enhances self-awareness', 'Promotes emotional well-being'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM2NjdFRUEiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg=='
    },
    {
      _id: '2',
      name: 'Body Scan Meditation',
      description: 'Systematically focus on different parts of the body to promote relaxation.',
      duration: '15-30 minutes',
      difficulty: 'beginner',
      steps: [
        'Lie down comfortably on your back',
        'Close your eyes and take several deep breaths',
        'Start at the top of your head and slowly scan down',
        'Notice any tension or sensations in each body part',
        'Breathe into areas of tension and let them relax',
        'Continue scanning down to your toes',
        'Take a few more deep breaths and slowly open your eyes'
      ],
      benefits: ['Reduces muscle tension', 'Improves sleep', 'Increases body awareness', 'Promotes deep relaxation'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM0Q0FGNTUiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg=='
    },
    {
      _id: '3',
      name: 'Loving-Kindness Meditation',
      description: 'Cultivate feelings of love and compassion for yourself and others.',
      duration: '10-20 minutes',
      difficulty: 'intermediate',
      steps: [
        'Sit comfortably and close your eyes',
        'Take several deep breaths to center yourself',
        'Begin by directing loving-kindness to yourself',
        'Repeat phrases like "May I be happy, may I be healthy"',
        'Gradually extend these wishes to loved ones',
        'Then to acquaintances and even difficult people',
        'Finally, extend to all beings everywhere',
        'Take a few deep breaths and open your eyes'
      ],
      benefits: ['Increases compassion', 'Reduces negative emotions', 'Improves relationships', 'Enhances emotional well-being'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiNGRjk5MzMiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA6LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg=='
    },
    {
      _id: '4',
      name: 'Walking Meditation',
      description: 'Practice mindfulness while walking slowly and deliberately.',
      duration: '10-30 minutes',
      difficulty: 'beginner',
      steps: [
        'Find a quiet path or space to walk',
        'Stand still and take a few deep breaths',
        'Begin walking very slowly, step by step',
        'Focus on the sensation of each foot touching the ground',
        'Notice the movement of your legs and body',
        'If your mind wanders, gently return to walking',
        'Continue for your chosen duration',
        'End by standing still and taking deep breaths'
      ],
      benefits: ['Improves focus', 'Reduces stress', 'Increases awareness', 'Combines movement with mindfulness'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM5OEM0MDAiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA6LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg=='
    },
    {
      _id: '5',
      name: 'Breathing Meditation',
      description: 'Focus solely on the breath to calm the mind and body.',
      duration: '5-15 minutes',
      difficulty: 'beginner',
      steps: [
        'Sit comfortably with your back straight',
        'Close your eyes and relax your body',
        'Focus your attention on your breathing',
        'Notice the natural rhythm of your breath',
        'Count each breath from 1 to 10, then repeat',
        'If you lose count, simply start over',
        'Continue for your chosen duration',
        'Slowly open your eyes and return to awareness'
      ],
      benefits: ['Calms the mind', 'Reduces anxiety', 'Improves focus', 'Regulates emotions'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiM2NjdFRUEiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA6LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg=='
    },
    {
      _id: '6',
      name: 'Mantra Meditation',
      description: 'Repeat a word or phrase to focus the mind and promote inner peace.',
      duration: '10-20 minutes',
      difficulty: 'intermediate',
      steps: [
        'Choose a meaningful word or phrase (mantra)',
        'Sit comfortably and close your eyes',
        'Take several deep breaths to relax',
        'Begin repeating your mantra silently',
        'Focus all your attention on the sound and vibration',
        'If thoughts arise, gently return to the mantra',
        'Continue for your chosen duration',
        'Slowly stop repeating and sit in silence',
        'Take a few deep breaths and open your eyes'
      ],
      benefits: ['Increases focus', 'Reduces mental chatter', 'Promotes inner peace', 'Enhances spiritual connection'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRkZGN0U3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjEwMCIgcj0iNjAiIGZpbGw9IiNGRjk5MzMiLz4KPHN2ZyB4PSIxMjAiIHk9IjcwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA6LjQ4IDIgMTJTNi40OCAyMiAxMiAyMlMyMiAxNy41MiAyMiAxMlMxNy41MiAyIDEyIDJaTTEyIDQuNEMxMy45OCAxMi40OCAxMiAxMiAxMiAxMlMxMC4wMiAxMi40OCAxMiA0LjRaTTEyIDE5LjZDMTAuMDIgMTEuNTIgMTIgMTIgMTIgMTJTMTMuOTggMTEuNTIgMTIgMTkuNloiLz4KPC9zdmc+Cjwvc3ZnPg=='
    }
  ];

  res.render('meditation', {
    title: 'Meditation Techniques - FitLife',
    user: req.user || null,
    techniques: meditationTechniques
  });
});

// New function for yoga benefits
export const getYogaBenefits = asyncHandler(async (req, res) => {
  const yogaBenefits = {
    physical: [
      {
        title: 'Improved Flexibility',
        description: 'Regular yoga practice increases flexibility and range of motion in joints and muscles.',
        benefits: ['Reduces injury risk', 'Improves posture', 'Enhances athletic performance', 'Relieves muscle tension']
      },
      {
        title: 'Increased Strength',
        description: 'Yoga builds functional strength by using your own body weight as resistance.',
        benefits: ['Builds lean muscle', 'Improves bone density', 'Enhances core stability', 'Supports joint health']
      },
      {
        title: 'Better Balance',
        description: 'Yoga poses challenge and improve your balance and coordination.',
        benefits: ['Prevents falls', 'Improves proprioception', 'Enhances focus', 'Builds confidence']
      },
      {
        title: 'Cardiovascular Health',
        description: 'Dynamic yoga styles provide cardiovascular benefits similar to aerobic exercise.',
        benefits: ['Lowers blood pressure', 'Improves circulation', 'Reduces heart disease risk', 'Increases stamina']
      }
    ],
    mental: [
      {
        title: 'Stress Reduction',
        description: 'Yoga activates the parasympathetic nervous system, promoting relaxation.',
        benefits: ['Lowers cortisol levels', 'Reduces anxiety', 'Improves sleep quality', 'Enhances mood']
      },
      {
        title: 'Mental Clarity',
        description: 'Regular practice improves focus, concentration, and mental clarity.',
        benefits: ['Increases attention span', 'Improves memory', 'Enhances decision-making', 'Reduces mental fog']
      },
      {
        title: 'Emotional Well-being',
        description: 'Yoga helps regulate emotions and promotes a positive outlook on life.',
        benefits: ['Reduces depression symptoms', 'Increases self-awareness', 'Improves emotional regulation', 'Boosts self-esteem']
      },
      {
        title: 'Mindfulness',
        description: 'Yoga cultivates present-moment awareness and mindful living.',
        benefits: ['Increases self-awareness', 'Improves relationships', 'Reduces rumination', 'Enhances life satisfaction']
      }
    ],
    spiritual: [
      {
        title: 'Inner Peace',
        description: 'Yoga practice helps you connect with your inner self and find peace.',
        benefits: ['Reduces inner conflict', 'Increases self-acceptance', 'Promotes gratitude', 'Enhances spiritual connection']
      },
      {
        title: 'Self-Discovery',
        description: 'Regular practice helps you understand yourself better and grow personally.',
        benefits: ['Increases self-awareness', 'Promotes personal growth', 'Improves intuition', 'Enhances life purpose']
      },
      {
        title: 'Connection',
        description: 'Yoga helps you feel more connected to yourself, others, and the world around you.',
        benefits: ['Improves relationships', 'Increases empathy', 'Promotes compassion', 'Enhances sense of belonging']
      }
    ]
  };

  res.render('yoga-benefits', {
    title: 'Yoga Benefits - FitLife',
    user: req.user || null,
    benefits: yogaBenefits
  });
});

export const getYogaById = asyncHandler(async (req, res) => {
  const yoga = await Yoga.findById(req.params.id)
    .populate('instructor', 'name avatar')
    .populate('rating');

  if (!yoga || !yoga.isActive) {
    return res.status(404).render('404', {
      title: 'Not Found - FitLife',
      user: req.user || null,
      message: 'Yoga session not found'
    });
  }

  res.render('yoga-detail', {
    title: `${yoga.title} - FitLife`,
    user: req.user || null,
    yoga
  });
});

export const createYoga = asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  const yogaData = {
    ...req.body,
    instructor: req.user._id,
    poses: req.body.poses ? JSON.parse(req.body.poses) : [],
    benefits: req.body.benefits ? req.body.benefits.split(',').map(b => b.trim()) : [],
    equipment: req.body.equipment ? req.body.equipment.split(',').map(e => e.trim()) : [],
    tags: req.body.tags ? req.body.tags.split(',').map(t => t.trim()) : []
  };

  if (req.file) {
    yogaData.image = `/uploads/yoga/${req.file.filename}`;
  }

  const yoga = await Yoga.create(yogaData);

  res.status(201).json({
    success: true,
    data: yoga
  });
});

export const updateYoga = asyncHandler(async (req, res) => {
  // Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  const yoga = await Yoga.findById(req.params.id);
  
  if (!yoga) {
    return res.status(404).json({
      success: false,
      message: 'Yoga session not found'
    });
  }

  // Check if user is instructor or admin
  if (yoga.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to update this yoga session'
    });
  }

  const updateData = { ...req.body };
  
  if (req.body.poses) {
    updateData.poses = JSON.parse(req.body.poses);
  }
  
  if (req.body.benefits) {
    updateData.benefits = req.body.benefits.split(',').map(b => b.trim());
  }
  
  if (req.body.equipment) {
    updateData.equipment = req.body.equipment.split(',').map(e => e.trim());
  }
  
  if (req.body.tags) {
    updateData.tags = req.body.tags.split(',').map(t => t.trim());
  }

  if (req.file) {
    updateData.image = `/uploads/yoga/${req.file.filename}`;
  }

  const updatedYoga = await Yoga.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true, runValidators: true }
  );

  res.json({
    success: true,
    data: updatedYoga
  });
});

export const deleteYoga = asyncHandler(async (req, res) => {
  const yoga = await Yoga.findById(req.params.id);
  
  if (!yoga) {
    return res.status(404).json({
      success: false,
      message: 'Yoga session not found'
    });
  }

  // Check if user is instructor or admin
  if (yoga.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to delete this yoga session'
    });
  }

  await Yoga.findByIdAndUpdate(req.params.id, { isActive: false });

  res.json({
    success: true,
    message: 'Yoga session deleted successfully'
  });
});

export const rateYoga = asyncHandler(async (req, res) => {
  const { rating } = req.body;
  
  if (rating < 1 || rating > 5) {
    return res.status(400).json({
      success: false,
      message: 'Rating must be between 1 and 5'
    });
  }

  const yoga = await Yoga.findById(req.params.id);
  
  if (!yoga) {
    return res.status(404).json({
      success: false,
      message: 'Yoga session not found'
    });
  }

  // Update rating
  const newAverage = ((yoga.rating.average * yoga.rating.count) + rating) / (yoga.rating.count + 1);
  
  await Yoga.findByIdAndUpdate(req.params.id, {
    'rating.average': newAverage,
    'rating.count': yoga.rating.count + 1
  });

  res.json({
    success: true,
    message: 'Rating submitted successfully'
  });
});

export const getYogaCategories = asyncHandler(async (req, res) => {
  const categories = await Yoga.distinct('category', { isActive: true });
  
  res.json({
    success: true,
    data: categories
  });
});
