const express = require('express');
const { requireAdmin } = require('../middleware/auth');
const router = express.Router();

// GET /api/equipment
router.get('/', (req, res) => {
  // TODO: read the equipment table
  res.json([
    { id: 1, name: 'Dumbbells' },
    { id: 2, name: 'Mat' }
  ]);
});

// POST /api/equipment (admin)
router.post('/', requireAdmin, (req, res) => {
  if (!req.body.name) {
    return res.status(400).json({ error: 'name is required' });
  }
  // TODO: return 409 if the name already exists, otherwise insert
  res.status(201).json({ id: 1, name: req.body.name });
});

// PUT /api/equipment/:id (admin)
router.put('/:id', requireAdmin, (req, res) => {
  if (!req.body.name) {
    return res.status(400).json({ error: 'name is required' });
  }
  // TODO: return 404 if missing, 409 if the name already exists, otherwise update
  res.json({ id: Number(req.params.id), name: req.body.name });
});

// DELETE /api/equipment/:id (admin)
router.delete('/:id', requireAdmin, (req, res) => {
  // TODO: return 404 if missing, 409 if an exercise uses this equipment, otherwise delete
  res.json({ message: 'Equipment deleted' });
});

module.exports = router;
