const mongoose = require("mongoose");

const skillProgressSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    skill: { type: String, required: true, lowercase: true, trim: true },
    level: { type: Number, min: 0, max: 100, default: 0 },
  },
  { timestamps: true }
);

// ek user ke liye ek skill ki ek hi entry
skillProgressSchema.index({ user: 1, skill: 1 }, { unique: true });

module.exports = mongoose.model("SkillProgress", skillProgressSchema);