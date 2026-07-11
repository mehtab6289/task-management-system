// routes/taskRoutes.js

const express = require('express');
const router = express.Router();
const {
  getTasks,
  getTaskStats,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

// Every route below requires a valid JWT — 'protect' middleware runs first.
router.get('/stats', protect, getTaskStats); // must be BEFORE '/:id' to avoid route conflicts
router.get('/', protect, getTasks);
router.post('/', protect, createTask);
router.put('/:id', protect, updateTask);
router.delete('/:id', protect, deleteTask);

module.exports = router;
