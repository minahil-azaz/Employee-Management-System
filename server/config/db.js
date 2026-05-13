import mongoose from "mongoose";

// Global cache for Vercel serverless
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

const connectDB = async () => {
  const MONGO_URI = process.env.MONGO_URI;

  // ❗ Better error handling (no hard crash without debug info)
  if (!MONGO_URI) {
    console.error("❌ MONGO_URI is missing in environment variables");
    console.error("👉 Add it in Vercel (Production + Preview + Development)");
    throw new Error("MONGO_URI is not defined in environment variables");
  }

  try {
    // If already connected, reuse it
    if (cached.conn) {
      return cached.conn;
    }

    // Create new connection promise only once
    if (!cached.promise) {
      cached.promise = mongoose.connect(MONGO_URI, {
        bufferCommands: false,
      });
    }

    cached.conn = await cached.promise;

    console.log("🚀 MongoDB connected successfully");

    return cached.conn;
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    throw error;
  }
};

export default connectDB;