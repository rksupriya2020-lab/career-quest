
const Guidance = require("../models/Guidance");

// Get all career guidance
const getAllGuidance = async (req, res) => {
  try {
    const guidance = await Guidance.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: guidance.length,
      guidance,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get guidance by category
const getGuidanceByCategory = async (req, res) => {
  try {
    const { category } = req.params;

    const guidance = await Guidance.find({
      category: { $regex: `^${category}$`, $options: "i" },
    });

    res.status(200).json({
      success: true,
      count: guidance.length,
      guidance,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getAllGuidance,
  getGuidanceByCategory,
};
