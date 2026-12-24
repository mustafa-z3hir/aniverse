import { Router } from 'express';
import { watchController } from '../controllers/watch.controller';
import { authMiddleware } from '../middlewares/auth';

const router = Router();

router.post('/progress', authMiddleware, (req, res, next) => watchController.saveProgress(req, res, next));
router.get('/history', authMiddleware, (req, res, next) => watchController.getHistory(req, res, next));
router.get('/continue', authMiddleware, (req, res, next) => watchController.getContinueWatching(req, res, next));

export { router as watchRoutes };
