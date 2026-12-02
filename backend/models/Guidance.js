
const mongoose = require("mongoose");

const guidanceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      enum: ["Career", "Skills", "Interview", "Learning"],
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    recommendedSkills: {
      type: [String],
      default: [],
    },

    resources: [
      {
        title: String,
        url: String,
      },
    ],

    targetRole: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Guidance", guidanceSchema);
