// server.js
// Purpose: The entry point of our backend application.
// This is the file we run with `node server.js` or `npm run dev`.

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// Load environment variables from .env — must run before anything uses process.env
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ---------------- Global Middleware ----------------
app.use(cors({
  origin:['http://localhost:3000' ,'https://taskmangmentsystem.netlify.app/'],
  credentials :true,
})); // allows the React frontend (different port) to call this API
app.use(express.json()); // parses incoming JSON bodies into req.body

// ---------------- Routes ----------------
app.get('/', (req, res) => {
  res.send('Task Management API is running...');
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));

// ---------------- Error Handling Middleware ----------------
// These MUST be registered LAST, after all routes.
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
