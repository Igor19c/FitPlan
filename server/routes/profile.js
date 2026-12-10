const express = require('express');
const { authenticate } = require('../middleware/auth');
const router = express.Router();

const GOALS = ['strength', 'toning', 'cardio'];
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const GENDERS = ['male', 'female'];

// GET /api/profile
router.get('/', authenticate, (req, res) => {
  // TODO: read the logged-in user and their equipment from the database
  res.json({
    full_name: 'Test User',
    email: 'test@example.com',
    goal: 'strength',
    level: 'beginner',
    available_minutes: 30,
    weight_kg: 70,
    age: 25,
    gender: 'male',
    equipment_ids: []
  });
});

// PUT /api/profile
router.put('/', authenticate, (req, res) => {
  const { goal, level, gender } = req.body;
  if (
    (goal && !GOALS.includes(goal)) ||
    (level && !LEVELS.includes(level)) ||
    (gender && !GENDERS.includes(gender))
  ) {
    return res.status(400).json({ error: 'Invalid goal, level or gender' });
  }
  // TODO: update users and user_equipment in the database
  res.json(req.body);
});

// DELETE /api/profile
router.delete('/', authenticate, (req, res) => {
  // TODO: delete the user; their plans, sessions and logs are deleted with them (ON DELETE CASCADE)
  res.json({ message: 'Account deleted' });
});

module.exports = router;
