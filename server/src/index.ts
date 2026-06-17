import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { z } from 'zod';
import { Enquiry } from './models/Enquiry';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

// Middleware
app.use(cors({
  origin: [CLIENT_URL, 'http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));
app.use(express.json());

// In-Memory Database Fallback if MongoDB is not available
let isMongoConnected = false;
const inMemoryEnquiries: any[] = [];

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ai-robotics-workshop';
  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(mongoUri);
    isMongoConnected = true;
    console.log('💚 Connected to MongoDB successfully.');
  } catch (error) {
    console.warn('⚠️ MongoDB Connection failed. Defaulting to in-memory database simulation.');
    console.warn(`Reason: ${(error as Error).message}`);
    isMongoConnected = false;
  }
};

connectDB();

// Input Validation Schema using Zod
const EnquirySchema = z.object({
  name: z.string().min(1, 'Name is required').trim(),
  email: z.string().email('Invalid email address').trim().toLowerCase(),
  phone: z.string().regex(/^\d{10}$/, 'Phone number must be exactly 10 digits')
});

// Routes
app.post('/api/enquiry', async (req: Request, res: Response, next: NextFunction): Promise<any> => {
  try {
    const parseResult = EnquirySchema.safeParse(req.body);
    if (!parseResult.success) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: parseResult.error.flatten().fieldErrors
      });
    }

    const { name, email, phone } = parseResult.data;

    let savedData;
    if (isMongoConnected) {
      // Save to real MongoDB
      savedData = await Enquiry.create({ name, email, phone });
      console.log('💾 Enquiry saved to MongoDB:', savedData);
    } else {
      // Save to In-Memory store
      savedData = {
        _id: `mem_${Math.random().toString(36).substring(2, 9)}`,
        name,
        email,
        phone,
        createdAt: new Date()
      };
      inMemoryEnquiries.push(savedData);
      console.log('💾 Enquiry saved to memory (Fallback Active):', savedData);
    }

    return res.status(201).json({
      success: true,
      message: 'Your registration enquiry has been received successfully!',
      data: savedData,
      database: isMongoConnected ? 'mongodb' : 'memory-fallback'
    });
  } catch (error) {
    next(error);
  }
});

// Health Check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    database: isMongoConnected ? 'connected' : 'in-memory-fallback',
    uptime: process.uptime()
  });
});

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('🔥 Server Error:', err);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Express server running on port http://localhost:${PORT}`);
});
