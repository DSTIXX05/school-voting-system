const express = require("express");
const { requestOtp, verifyOtp } = require("../controllers/authController");
const router = express.Router();
const { registerUser } = require("../controllers/authController");
const { getAllUsers } = require("../controllers/userController");

//users CRUD
router.post("/register", registerUser);

//otp
router.post("/request-otp", requestOtp);
router.post("/verify-otp", verifyOtp);

module.exports = router;
