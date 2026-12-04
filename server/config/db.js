import mongoose from 'mongoose';

let isConnected = false;

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/freelax_international';
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500,
    });
    isConnected = true;
    console.log(` MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    isConnected = false;
    console.warn(`⚠️ MongoDB Connection failed: ${error.message}`);
    console.warn(`🚀 Freelax International is running in Smart Hybrid Mode (Active In-Memory & Local Sync).`);
    return false;
  }
};

export const getDBStatus = () => isConnected;
