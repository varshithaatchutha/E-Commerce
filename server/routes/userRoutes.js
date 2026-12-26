
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  logoutUser,
  getUserProfile,
  updateUserProfile,
  changePassword,
  forgotPassword,
  resetPassword,
  getAllUsers,
  deleteUser
} = require("../controllers/user_controller");

const {
  protect,
  admin
} = require("../middleware/authmiddleware");

// Authentication routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", protect, logoutUser);

// User profile routes
router.get("/profile", protect, getUserProfile);
router.put("/update-profile", protect, updateUserProfile);
router.put("/change-password", protect, changePassword);

// Password reset routes
router.post("/forgot-password", forgotPassword);
router.put("/reset-password/:token", resetPassword);

// Admin routes
router.get("/all", protect, admin, getAllUsers);
router.delete("/:id", protect, admin, deleteUser);

module.exports = router;
