import express from 'express';
import { authMiddleware, requireRole } from '../middleware/auth.js';
import {
  createProject,
  getUserProjects,
  addProjectMember,
  removeProjectMember,
  getProjectDetails,
} from '../controllers/projectController.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/', createProject);
router.get('/', getUserProjects);
router.get('/:projectId', getProjectDetails);
router.post('/:projectId/members', requireRole('admin'), addProjectMember);
router.delete('/:projectId/members/:userId', requireRole('admin'), removeProjectMember);

export default router;
