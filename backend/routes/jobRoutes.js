
const express = require("express");

const router = express.Router();

const {
  getAllJobs,
  getJobById,
  createJob,
} = require("../controllers/jobController");

// Get all active jobs
router.get("/", getAllJobs);

// Get a single job
router.get("/:id", getJobById);

// Create a new job
router.post("/", createJob);

module.exports = router;
