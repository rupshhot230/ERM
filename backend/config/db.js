import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoMemoryServer = null;

export const connectDB = async () => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/erm_db';
    // Set connection timeout short for fast fallback
    const conn = await mongoose.connect(connStr, {
      serverSelectionTimeoutMS: 2000
    });
    console.log(`[Database] MongoDB Connected to ${conn.connection.host}`);
  } catch (error) {
    console.warn(`[Database] Local MongoDB connection failed (${error.message}). Starting MongoMemoryServer...`);
    try {
      mongoMemoryServer = await MongoMemoryServer.create();
      const uri = mongoMemoryServer.getUri();
      const conn = await mongoose.connect(uri);
      console.log(`[Database] In-Memory MongoDB Connected successfully: ${conn.connection.host}`);
    } catch (memErr) {
      console.error(`[Database] MongoMemoryServer failed: ${memErr.message}`);
      process.exit(1);
    }
  }
};
