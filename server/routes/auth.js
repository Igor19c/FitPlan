const express = require('express');
const router = express.Router();

// POST /api/auth/register
router.post('/register', (req, res) => {
  const { full_name, email, password } = req.body;
  if (!full_name || !email || !password) {
    return res.status(400).json({ error: 'full_name, email and password are required' });
  }
  // TODO: return 409 if the email exists, hash the password, insert into users, sign a JWT
  res.status(201).json({
    user: { id: 1, full_name, email, role: 'user' },
    token: 'TODO-jwt'
  });
});

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'email and password are required' });
  }
  // TODO: find the user, compare the password hash (401 if wrong), sign a JWT
  res.json({
    user: { id: 1, full_name: 'Test User', role: 'user' },
    token: 'TODO-jwt'
  });
});

module.exports = router;
