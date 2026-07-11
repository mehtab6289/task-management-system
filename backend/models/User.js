// models/User.js
// Purpose: Defines the structure (schema) of a "User" document in MongoDB.
// Mongoose schemas give us validation, default values, and query helper methods.

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a name'],
      trim: true, // removes extra whitespace
    },
    email: {
      type: String,
      required: [true, 'Please add an email'],
      unique: true, // no two users can have the same email
      trim: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email',
      ],
    },
    password: {
      type: String,
      required: [true, 'Please add a password'],
      minlength: 6,
      select: false, // password will NOT be returned in queries by default
    },
  },
  {
    timestamps: true, // automatically adds createdAt and updatedAt fields
  }
);

// -----------------------------------------------------------------------
// MONGOOSE MIDDLEWARE (a "pre-save hook")
// This function runs automatically BEFORE a user document is saved.
// We use it to hash the password so we NEVER store plain text passwords.
// -----------------------------------------------------------------------
userSchema.pre('save', async function (next) {
  // Only hash the password if it has been modified (or is new)
  // This prevents re-hashing an already-hashed password on unrelated updates.
  if (!this.isModified('password')) {
    return next();
  }

  const salt = await bcrypt.genSalt(10); // generates a random "salt" string
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// -----------------------------------------------------------------------
// INSTANCE METHOD: matchPassword
// Lets us compare a plain text password (from login form) with the
// hashed password stored in the database.
// -----------------------------------------------------------------------
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
