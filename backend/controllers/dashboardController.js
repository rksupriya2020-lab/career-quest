
const Job = require("../models/Job");
const Application = require("../models/Application");

// Get dashboard statistics for logged-in student
const getDashboardStats = async (req, res) => {
  try {
    const studentId = req.user.id;

    const [
      totalJobs,
      totalApplications,
      shortlistedApplications,
      selectedApplications,
    ] = await Promise.all([
      Job.countDocuments(),
      Application.countDocuments({ student: studentId }),
      Application.countDocuments({
        student: studentId,
        status: "Shortlisted",
      }),
      Application.countDocuments({
        student: studentId,
        status: "Selected",
      }),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalJobs,
        totalApplications,
        shortlistedApplications,
        selectedApplications,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { getDashboardStats };
