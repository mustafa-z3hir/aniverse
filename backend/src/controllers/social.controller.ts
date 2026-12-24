import { Request, Response, NextFunction } from 'express';
import { socialService } from '../services/social.service';
import { AuthRequest } from '../middlewares/auth';

export class SocialController {
  async createComment(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const comment = await socialService.createComment(req.userId!, req.body);
      res.status(201).json({ success: true, data: comment });
    } catch (error) {
      next(error);
    }
  }

  async getComments(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const page = req.query.page ? parseInt(req.query.page as string) : 1;
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 20;
      const result = await socialService.getComments(req.params.episodeId, page, limit);
      res.status(200).json({ success: true, ...result });
    } catch (error) {
      next(error);
    }
  }

  async addFriend(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const friend = await socialService.addFriend(req.userId!, req.body.addresseeId);
      res.status(201).json({ success: true, data: friend });
    } catch (error) {
      next(error);
    }
  }

  async getFeed(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const page = req.query.page ? parseInt(req.query.page as string) : 1;
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 20;
      const result = await socialService.getFeed(req.userId!, page, limit);
      res.status(200).json({ success: true, ...result });
    } catch (error) {
      next(error);
    }
  }
}

export const socialController = new SocialController();
