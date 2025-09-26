const User = require("../models/User");

const generateOtp = require("../utils/generateOtp");
const sendEmail = require("../utils/sendEmail");

const jwt = require("jsonwebtoken");

exports.requestOtp = async (req, res) => {
  const { email, student_ID } = req.body;
  const user = await User.findOne({ email, student_ID });
  if (!user) return res.status(404).json({ msg: "User not found" });

  const otp = generateOtp();
  user.otp = otp;
  user.otpExpiry = Date.now() + 5 * 60 * 1000; // 5 mins
  await user.save();

  await sendEmail(email, "Your OTP Code", `Your OTP is ${otp}`);

  res.json({ msg: "OTP sent to email" });
};

exports.verifyOtp = async (req, res) => {
  const { email, otp } = req.body;
  const user = await User.findOne({ email, otp });

  if (!user || user.otpExpiry < Date.now()) {
    return res.status(400).json({ msg: "Invalid or expired OTP" });
  }

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: "15m",
  });
  res.json({ token });
};

exports.registerUser = async (req, res) => {
  try {
    const { name, student_ID, email, level } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ student_ID });
    if (existingUser) {
      return res.status(400).json({ message: "User already registered." });
    }

    const user = new User({ name, student_ID, email, level });
    await user.save();

    res.status(201).json({ message: "User registered successfully.", user });
  } catch (err) {
    res.status(500).json({ message: "Server error.", error: err.message });
  }
};
