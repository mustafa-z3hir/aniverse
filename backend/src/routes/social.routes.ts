import { Router } from 'express';
import { socialController } from '../controllers/social.controller';
import { authMiddleware } from '../middlewares/auth';

const router = Router();

router.post('/comment', authMiddleware, (req, res, next) => socialController.createComment(req, res, next));
router.get('/comments/:episodeId', (req, res, next) => socialController.getComments(req, res, next));
router.post('/friend/add', authMiddleware, (req, res, next) => socialController.addFriend(req, res, next));
router.get('/feed', authMiddleware, (req, res, next) => socialController.getFeed(req, res, next));

export { router as socialRoutes };
