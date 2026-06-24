const mongoose = require("mongoose");
const dns = require("dns");

// Try to fix DNS resolution
dns.setServers(["8.8.8.8", "8.8.4.4"]);
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Database connected successfully");
  } catch (error) {
    console.log("Database connection error:", error);
  }
  console.log("Mongo URI:", process.env.MONGODB_URI);
  console.log("Database Name:", mongoose.connection.name);
}

module.exports = connectDB;
