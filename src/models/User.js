const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  studentId: { type: String, unique: true },
  otp: String,
  otpExpiry: Date,
  hasVoted: { type: Boolean, default: false },
});

module.exports = mongoose.model("User", userSchema);
