import express, { Application, Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './config/db';

// Route Imports
import authRoutes from './routes/authRoutes';
import leadRoutes from './routes/leadRoutes';

// Middleware Imports
import { notFound, errorHandler } from './middlewares/errorMiddleware';

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express
const app: Application = express();

// Global Middleware
app.use(cors());
app.use(express.json()); // Parses incoming JSON payloads

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/leads', leadRoutes);

// Base Health Check Route
app.get('/', (req: Request, res: Response) => {
  res.send('Smart Leads API is running...');
});

// Custom Error Handling Middleware
// (These must be placed after all routes)
app.use(notFound);
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});