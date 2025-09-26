const User = require("../models/User");

const generateOtp = require("../utils/generateOtp");
const sendEmail = require("../utils/sendEmail");

const jwt = require("jsonwebtoken");

//registerUser is in the authController
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

exports.getUser = async (req, res) => {
  try {
    let user = await User.findById(req.params.id);
    if (!user) {
      res.send.status(404).json({ message: "User not found!" });
    }
    //if user found
    res.status(200).json({ status: "success", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    let user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!user) {
      return res.status(404).json({ message: "User not found!" });
    }
    res.status(200).json({ status: "success", user });
  } catch {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found!" });
    }
    res.status(204).json({ status: "deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
