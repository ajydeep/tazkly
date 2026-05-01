import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import {
  createTask,
  getProjectTasks,
  updateTask,
  deleteTask,
} from '../controllers/taskController.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/', createTask);
router.get('/', getProjectTasks);
router.patch('/:taskId', updateTask);
router.delete('/:taskId', deleteTask);

export default router;
