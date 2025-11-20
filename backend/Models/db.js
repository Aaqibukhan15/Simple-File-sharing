const mongoose = require('mongoose');
require('dotenv').config();
const mongo_url = process.env.MONGO_URL;

async function connectDB() {
  try {
    await mongoose.connect(mongo_url);
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
  }
}

connectDB();

module.exports = mongoose;
