
const express = require("express");

const router = express.Router();

const {
  saveJob,
  getSavedJobs,
  removeSavedJob,
} = require("../controllers/savedJobController");

const protect = require("../middleware/authMiddleware");

// Save a job
router.post("/", protect, saveJob);

// View saved jobs
router.get("/", protect, getSavedJobs);

// Remove a saved job
router.delete("/:jobId", protect, removeSavedJob);

module.exports = router;
