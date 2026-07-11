// middleware/errorMiddleware.js
// Purpose: Centralized error handling so we don't repeat try-catch
// error-formatting logic in every controller.

// Handles requests to routes that don't exist
const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error); // passes the error to errorHandler below
};

// Express recognizes this as an error-handling middleware because
// it takes FOUR arguments (err, req, res, next).
const errorHandler = (err, req, res, next) => {
  // Sometimes an error comes in with status 200 by mistake — default to 500
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  // Mongoose bad ObjectId (e.g. malformed id in URL)
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    statusCode = 404;
    message = 'Resource not found';
  }

  res.status(statusCode).json({
    message,
    // Only show stack trace in development, never in production
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

module.exports = { notFound, errorHandler };
