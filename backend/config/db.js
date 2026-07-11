// config/db.js
// Purpose: Handles the connection between our Express app and MongoDB.
// We keep this separate from server.js to follow Single Responsibility Principle.

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    // If DB connection fails, there's no point running the server.
    process.exit(1);
  }
};

module.exports = connectDB;
