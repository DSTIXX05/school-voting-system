const express = require("express");
const connectDB = require("./config/db");
// const authRoutes = require("./routes/authRoutes");
// const voteRoutes = require("./routes/voteRoutes");
// const receiptRoutes = require("./routes/receiptRoutes");

require("dotenv").config();
connectDB();

const app = express();
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Hello, world!");
});

// app.use("/auth", authRoutes);
// app.use("/vote", voteRoutes);
// app.use("/receipt", receiptRoutes);

module.exports = app;
