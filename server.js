import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import careerRoadmapRouter from './routes/careerRoadmap.route.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: 'https://ai-path-carrer-generator.vercel.app'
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