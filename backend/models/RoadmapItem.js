const mongoose = require("mongoose");

const roadmapItemSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    week: { type: String, required: true },
    title: { type: String, required: true },
    status: {
      type: String,
      enum: ["completed", "in-progress", "upcoming"],
      default: "upcoming",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("RoadmapItem", roadmapItemSchema);