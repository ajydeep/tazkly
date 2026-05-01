import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { getDashboardStats } from '../controllers/dashboardController.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/:projectId', getDashboardStats);

export default router;
