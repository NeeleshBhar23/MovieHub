import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import authRoutes from './routes/auth.js';
import movieRoutes from './routes/movies.js';
import commentRoutes from './routes/comments.js';

// Make sure to create a .env file for your PORT and MONGODB_URI
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json()); // Middleware to parse JSON bodies

const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGODB_URI;

// --- API Routes ---
app.use('/api/auth', authRoutes); 
app.use('/api/movies', movieRoutes);
app.use('/api/comments', commentRoutes);

// --- Database Connection ---
mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connected successfully."))
  .catch(err => console.error("MongoDB connection error:", err));

app.get('/', (req, res) => {
  res.send('MovieHub API is running!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});