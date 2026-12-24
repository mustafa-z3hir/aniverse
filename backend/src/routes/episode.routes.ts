import { Router } from 'express';
import { episodeController } from '../controllers/episode.controller';

const router = Router();

router.get('/:id', (req, res, next) => episodeController.getById(req, res, next));

export { router as episodeRoutes };
