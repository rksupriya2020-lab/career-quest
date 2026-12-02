
const express = require("express");
const router = express.Router();

const {
  registerStudent,
  loginStudent,
  getStudentProfile,
  updateStudentProfile,
} = require("../controllers/studentController");

const protect = require("../middleware/authMiddleware");

// Student registration
router.post("/register", registerStudent);

// Student login
router.post("/login", loginStudent);

// View student profile
router.get("/profile", protect, getStudentProfile);

// Update student profile
router.put("/profile", protect, updateStudentProfile);

module.exports = router;
