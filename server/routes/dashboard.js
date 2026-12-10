const express = require('express');
const { authenticate } = require('../middleware/auth');
const router = express.Router();

// GET /api/dashboard?from=YYYY-MM-DD&to=YYYY-MM-DD
router.get('/', authenticate, (req, res) => {
  // TODO: query workout_sessions; the default range is the last month
  res.json({
    workouts_this_week: 0,
    workouts_in_range: 0,
    last_workout_date: null,
    weekly_chart: [],
    recent_sessions: []
  });
});

module.exports = router;
