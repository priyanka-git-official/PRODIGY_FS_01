const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

// Registration route
router.post("/register", registerUser);

// Login route
router.post("/login", loginUser);

// Get currently logged-in user
router.get("/me", protect, getCurrentUser);

// Logout route
router.post("/logout", logoutUser);


module.exports = router;