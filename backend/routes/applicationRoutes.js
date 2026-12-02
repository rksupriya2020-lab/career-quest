
const express = require("express");
const router = express.Router();

const {
  applyForJob,
  getMyApplications,
} = require("../controllers/applicationController");

const authMiddleware = require("../middleware/authMiddleware");

// Apply for a job
router.post("/", authMiddleware, applyForJob);

// View my applications
router.get("/my-applications", authMiddleware, getMyApplications);

module.exports = router;
