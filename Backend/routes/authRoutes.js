const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  changePassword,
  logoutUser,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  validate,
  registerValidation,
  loginValidation,
} = require("../middleware/validationMiddleware");

// Public Routes
router.post(
  "/register",
  registerValidation,
  validate,
  registerUser
);

router.post(
  "/login",
  loginValidation,
  validate,
  loginUser
);

// Protected Routes
router.get(
  "/profile",
  protect,
  getProfile
);

router.put(
  "/profile/update",
  protect,
  upload.single("profileImage"),
  updateProfile
);

router.put(
  "/change-password",
  protect,
  changePassword
);

router.post(
  "/logout",
  protect,
  logoutUser
);

module.exports = router;