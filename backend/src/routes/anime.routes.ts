import { Router } from 'express';
import { animeController } from '../controllers/anime.controller';
import { episodeController } from '../controllers/episode.controller';
import { authMiddleware, adminMiddleware } from '../middlewares/auth';

const router = Router();

router.get('/', (req, res, next) => animeController.list(req, res, next));
router.get('/:id', (req, res, next) => animeController.getById(req, res, next));
router.post('/', authMiddleware, adminMiddleware, (req, res, next) => animeController.create(req, res, next));
router.get('/:id/episodes', (req, res, next) => episodeController.getByAnimeId(req, res, next));

export { router as animeRoutes };
