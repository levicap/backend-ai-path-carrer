import express from 'express';
import CareerRoadmapController from '../controllers/CareerRoadmapController.js';

const router = express.Router();

router.post('/generate', CareerRoadmapController.generateRoadmap);

export default router;