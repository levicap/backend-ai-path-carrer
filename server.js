import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import careerRoadmapRouter from './routes/careerRoadmap.route.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
// CORS middleware
app.use(cors({
  origin: [
    'https://ai-path-carrer-generator.vercel.app', // your frontend
    'http://localhost:8080', // allow local dev frontend
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));
app.use(express.json());

// Routes
app.use('/api/roadmap', careerRoadmapRouter);

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Career Roadmap Generator API is running!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});