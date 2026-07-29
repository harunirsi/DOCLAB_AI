import { Router } from 'express';
import { generateLab, getLabById, chatCopilot, saveLabProgress } from '../controllers/lab.controller';
import { requireAuth } from '../middlewares/auth.middleware';

const router = Router();

// POST /api/labs/generate/:documentId
router.post('/generate/:documentId', requireAuth, generateLab);

// GET /api/labs/:id
router.get('/:id', getLabById);

// POST /api/labs/:id/chat
router.post('/:id/chat', chatCopilot); // Optional: requireAuth if needed

// POST /api/labs/:id/progress
router.post('/:id/progress', requireAuth, saveLabProgress);

export default router;
