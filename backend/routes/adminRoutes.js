const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { getAllUsers, deleteUser, updateUser } = require("../controllers/authController");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Admin-only dashboard route
router.get(
  "/dashboard",
  protect,
  authorizeRoles("admin"),
  (req, res) => {
    res.status(200).json({
      message: "Welcome to the Admin Dashboard!",
      user: req.user
    });
  }
);

router.get(
  "/users",
  protect,
  authorizeRoles("admin"),
  getAllUsers
);

router.delete(
  "/users/:id",
  protect,
  authorizeRoles("admin"),
  deleteUser
);

router.put(
  "/users/:id",
  protect,
  authorizeRoles("admin"),
  updateUser
);

module.exports = router;