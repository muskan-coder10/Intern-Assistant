const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { sendOTPEmail, sendLoginSuccessEmail } = require("../utils/sendEmail");

exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        onboardingComplete: user.onboardingComplete,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Step 1: Send OTP to email (replaces old password-based login)
exports.sendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "No account found with this email" });
    }

    // Agar pichla OTP abhi bhi kaafi fresh hai (5 min me se 4+ min bacha hai),
    // matlab ~1 min pehle hi bheja gaya tha — dobara mat bhejo, purana wahi rehne do.
    const OTP_VALIDITY_MS = 5 * 60 * 1000;
    const RESEND_COOLDOWN_MS = 60 * 1000;

    if (
      user.otp &&
      user.otpExpiry &&
      user.otpExpiry - Date.now() > OTP_VALIDITY_MS - RESEND_COOLDOWN_MS
    ) {
      const waitSeconds = Math.ceil(
        (user.otpExpiry - Date.now() - (OTP_VALIDITY_MS - RESEND_COOLDOWN_MS)) / 1000
      );
      return res.status(429).json({
        message: `Please wait ${waitSeconds}s before requesting another OTP`,
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpiry = Date.now() + OTP_VALIDITY_MS;
    await user.save();

    // TEMPORARY for demo — remove after email issue is fixed
    console.log(`OTP for ${email}: ${otp}`);

    // Respond immediately — don't wait for email to send (avoids timeout)
    res.status(200).json({ message: "OTP sent to your email" });

    // Send email in background; failure here won't block the response
    sendOTPEmail(email, otp).catch((err) => {
      console.error("Failed to send OTP email:", err.message);
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Step 2: Verify OTP and log the user in
exports.verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user || !user.otp || !user.otpExpiry) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    // String comparison safe rakhne ke liye trim + String() dono side
    const isMatch = String(user.otp).trim() === String(otp).trim();
    const isExpired = user.otpExpiry < Date.now();

    if (!isMatch || isExpired) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    // Respond immediately — don't wait for login-success email
    res.status(200).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        onboardingComplete: user.onboardingComplete,
      },
    });

    // Send login-success email in background
    sendLoginSuccessEmail(email).catch((err) => {
      console.error("Failed to send login success email:", err.message);
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get logged-in user's full profile
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password -otp -otpExpiry");
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Complete onboarding / update profile
exports.updateProfile = async (req, res) => {
  try {
    const { status, year, experience, branch, domain } = req.body;

    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        status,
        year,
        experience,
        branch,
        domain,
        onboardingComplete: true,
      },
      { new: true }
    ).select("-password -otp -otpExpiry");

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};