const mongoose = require('mongoose');

let isFallbackMode = false;

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/gym-website';
  try {
    mongoose.set('strictQuery', true);
    // Timeout in 3 seconds to avoid blocking the app start if MongoDB is not running
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    isFallbackMode = false;
    return conn;
  } catch (error) {
    console.log('⚠️ MongoDB Connection Failed. Running GymWebsite in local JSON-file Database Mode.');
    isFallbackMode = true;
    return null;
  }
};

const getDbMode = () => isFallbackMode;

module.exports = { connectDB, getDbMode };
