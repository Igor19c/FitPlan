const express = require('express');
const { requireAdmin } = require('../middleware/auth');
const router = express.Router();

const LEVELS = ['beginner', 'intermediate', 'advanced'];
const TYPES = ['strength', 'cardio'];
const REQUIRED = ['name', 'muscle_group', 'set_duration_sec', 'level', 'exercise_type', 'default_sets'];

function validExercise(body) {
  return (
    REQUIRED.every((f) => body[f] !== undefined && body[f] !== '') &&
    LEVELS.includes(body.level) &&
    TYPES.includes(body.exercise_type)
  );
}

// GET /api/exercises?search=&muscle_group=&equipment_id=&level=&exercise_type=
router.get('/', (req, res) => {
  // TODO: query the exercises table with the filters from req.query
  res.json([
    { id: 1, name: 'Push-up', image_url: null, muscle_group: 'chest', equipment_name: 'No equipment', level: 'beginner' },
    { id: 2, name: 'Dumbbell Squat', image_url: null, muscle_group: 'legs', equipment_name: 'Dumbbells', level: 'beginner' }
  ]);
});

// GET /api/exercises/:id
router.get('/:id', (req, res) => {
  // TODO: read the exercise from the database; return 404 if it does not exist
  res.json({
    id: Number(req.params.id),
    name: 'Push-up',
    description: 'Lower your chest to the floor and push back up.',
    image_url: null,
    muscle_group: 'chest',
    equipment_id: null,
    set_duration_sec: 40,
    level: 'beginner',
    exercise_type: 'strength',
    default_sets: 3,
    default_reps: 12
  });
});

// POST /api/exercises (admin)
router.post('/', requireAdmin, (req, res) => {
  if (!validExercise(req.body)) {
    return res.status(400).json({ error: 'Missing or invalid exercise fields' });
  }
  // TODO: insert into exercises
  res.status(201).json({ id: 1, ...req.body });
});

// PUT /api/exercises/:id (admin)
router.put('/:id', requireAdmin, (req, res) => {
  if (
    (req.body.level && !LEVELS.includes(req.body.level)) ||
    (req.body.exercise_type && !TYPES.includes(req.body.exercise_type))
  ) {
    return res.status(400).json({ error: 'Invalid level or exercise_type' });
  }
  // TODO: update the exercise; return 404 if it does not exist
  res.json({ id: Number(req.params.id), ...req.body });
});

// DELETE /api/exercises/:id (admin)
router.delete('/:id', requireAdmin, (req, res) => {
  // TODO: return 404 if missing, 409 if the exercise is used in a plan or a log, otherwise delete
  res.json({ message: 'Exercise deleted' });
});

module.exports = router;
