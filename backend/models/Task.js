// models/Task.js
// Purpose: Defines the structure of a "Task" document in MongoDB.

const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    // Every task belongs to a specific user.
    // This creates a "reference" relationship (like a foreign key in SQL).
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // tells Mongoose this ID points to a document in the User collection
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Please add a task title'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'], // only these 3 values are allowed
      default: 'Medium',
    },
    dueDate: {
      type: Date,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Task', taskSchema);
