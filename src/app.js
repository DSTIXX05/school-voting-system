const express = require("express");
const app = express();
const morgan = require("morgan");

require("dotenv").config();

// Middleware
app.use(express.json());

if (process.env.ENV === "development") {
  app.use(morgan("dev"));
}

// Routes
const authRoutes = require("./routes/authRoutes");
const voteRoutes = require("./routes/voteRoutes");
const receiptRoutes = require("./routes/receiptRoutes");
const userRoutes = require("./routes/userRoutes");

app.use("/auth", authRoutes);
app.use("/vote", voteRoutes);
app.use("/receipt", receiptRoutes);
app.use("/user", userRoutes);
app.use("/", (req, res) => {
  res.send("Server started!");
});

// Error handling middleware (optional)
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message });
});

module.exports = app;
