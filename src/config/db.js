const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    MONGO_URI = process.env.MONGO_URI.replace(
      "<DB_PASSWORD>",
      process.env.PASSWORD
    );
    // MONGO_URI = process.env.MONGO_URI_full;
    console.log(MONGO_URI);
    await mongoose.connect(MONGO_URI, {});
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
