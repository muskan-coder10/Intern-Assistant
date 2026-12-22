const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    isAdmin: { type: Boolean, default: false },
    otp: { type: String },
    otpExpiry: { type: Number },

    onboardingComplete: { type: Boolean, default: false },

    status: { type: String, default: "" },
    year: { type: String, default: "" },
    experience: { type: String, default: "" },
    branch: { type: String, default: "" },
    domain: { type: String, default: "" },
    applicationsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);