
const express = require("express");
const router = express.Router();

const {
  getAllGuidance,
  getGuidanceByCategory,
} = require("../controllers/guidanceController");

// Get all guidance
router.get("/", getAllGuidance);

// Get guidance by category
router.get("/category/:category", getGuidanceByCategory);

module.exports = router;
