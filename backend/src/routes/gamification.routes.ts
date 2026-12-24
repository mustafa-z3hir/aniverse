import { Router } from 'express';
import { gamificationController } from '../controllers/gamification.controller';

const router = Router();

router.get('/:id/stats', (req, res, next) => gamificationController.getUserStats(req, res, next));
router.get('/:id/badges', (req, res, next) => gamificationController.getUserBadges(req, res, next));

export { router as gamificationRoutes };
