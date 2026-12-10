const express = require('express');
const { authenticate } = require('../middleware/auth');
const router = express.Router();

const GOALS = ['strength', 'toning', 'cardio'];
const LEVELS = ['beginner', 'intermediate', 'advanced'];

// POST /api/plans/generate
// Body: available_minutes, goal, level, equipment_ids[] (all optional except the time; defaults come from the profile)
router.post('/generate', authenticate, (req, res) => {
  const { available_minutes, goal, level } = req.body;
  if (
    !Number.isInteger(available_minutes) || available_minutes <= 0 ||
    (goal && !GOALS.includes(goal)) ||
    (level && !LEVELS.includes(level))
  ) {
    return res.status(400).json({ error: 'Invalid available_minutes, goal or level' });
  }
  // TODO: run the generator algorithm (section 5 of the specification) and save the plan.
  // Return 400 with warm-up options if no workout can be built.
  res.status(201).json({
    id: 1,
    title: 'Generated workout',
    source: 'generated',
    goal: goal || 'strength',
    total_duration_minutes: 20,
    items: [
      { exercise_id: 2, name: 'Dumbbell Squat', sets: 3, reps: 12, duration_sec: null, recommended_weight: null, rest_seconds: 60 },
      { exercise_id: 1, name: 'Push-up', sets: 3, reps: 12, duration_sec: null, recommended_weight: null, rest_seconds: 60 }
    ]
  });
});

// GET /api/plans
router.get('/', authenticate, (req, res) => {
  // TODO: read the logged-in user's plans from the database
  res.json([
    { id: 1, title: 'Generated workout', source: 'generated', total_duration_minutes: 20, created_at: '2026-12-10T10:00:00.000Z' }
  ]);
});

module.exports = router;
