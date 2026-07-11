// controllers/taskController.js
// Purpose: Business logic for Task CRUD + search + dashboard stats.

const Task = require('../models/Task');

// @desc    Get all tasks for logged-in user (supports search + filter)
// @route   GET /api/tasks?search=&priority=&completed=
// @access  Private
const getTasks = async (req, res, next) => {
  try {
    const { search, priority, completed } = req.query;

    // Base filter: only fetch tasks belonging to the logged-in user.
    // This is CRITICAL — without this, users could see each other's tasks.
    const filter = { user: req.user._id };

    // Search by title (case-insensitive partial match)
    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }

    if (priority) {
      filter.priority = priority;
    }

    if (completed !== undefined) {
      filter.completed = completed === 'true';
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 }); // newest first

    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard statistics
// @route   GET /api/tasks/stats
// @access  Private
const getTaskStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const totalTasks = await Task.countDocuments({ user: userId });
    const completedTasks = await Task.countDocuments({
      user: userId,
      completed: true,
    });
    const pendingTasks = totalTasks - completedTasks;

    res.status(200).json({ totalTasks, completedTasks, pendingTasks });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res, next) => {
  try {
    const { title, description, priority, dueDate } = req.body;

    if (!title) {
      res.status(400);
      throw new Error('Task title is required');
    }

    const task = await Task.create({
      user: req.user._id, // link task to logged-in user
      title,
      description,
      priority,
      dueDate,
    });

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    // Ownership check — a user should only edit THEIR OWN tasks
    if (task.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Not authorized to update this task');
    }

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // return the updated document instead of the old one
      runValidators: true, // re-run schema validation on update
    });

    res.status(200).json(updatedTask);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    if (task.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Not authorized to delete this task');
    }

    await task.deleteOne();

    res.status(200).json({ message: 'Task deleted successfully', id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  getTaskStats,
  createTask,
  updateTask,
  deleteTask,
};
