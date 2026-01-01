import User from "../models/User.js";
import { createError } from "../error.js";

export const verifyAdmin = async (req, res, next) => {
  try {
    // First verify token (should be called before this middleware)
    if (!req.user || !req.user.id) {
      return next(createError(401, "You are not authenticated!"));
    }

    // Get user from database to check role
    const user = await User.findById(req.user.id);
    if (!user) {
      return next(createError(404, "User not found"));
    }

    if (user.role !== "admin") {
      return next(createError(403, "You are not authorized! Admin access required."));
    }

    req.user.role = user.role; // Add role to req.user for convenience
    return next();
  } catch (err) {
    next(err);
  }
};

