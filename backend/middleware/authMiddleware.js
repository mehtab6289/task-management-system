// middleware/authMiddleware.js
// Purpose: "Checkpoint" middleware. Runs BEFORE protected controller functions.
// It checks whether a valid JWT token was sent with the request.
// If valid -> attaches the user to req.user and allows request to continue.
// If invalid/missing -> blocks the request with a 401 Unauthorized error.

const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  // Standard convention: token is sent as "Authorization: Bearer <token>"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Extract token string (remove the word "Bearer")
      token = req.headers.authorization.split(' ')[1];

      // Verify token using our secret key. Throws an error if invalid/expired.
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // decoded contains { id: user._id, iat, exp }
      // Fetch user from DB and attach to request object (excluding password)
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({ message: 'User not found' });
      }

      next(); // move on to the actual controller
    } catch (error) {
      console.error(error.message);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

module.exports = { protect };
