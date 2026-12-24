import { Request, Response, NextFunction } from 'express';
import { gamificationService } from '../services/gamification.service';

export class GamificationController {
  async getUserStats(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const stats = await gamificationService.getUserStats(req.params.id);
      res.status(200).json({ success: true, data: stats });
    } catch (error) {
      next(error);
    }
  }

  async getUserBadges(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const badges = await gamificationService.getUserBadges(req.params.id);
      res.status(200).json({ success: true, data: badges });
    } catch (error) {
      next(error);
    }
  }
}

export const gamificationController = new GamificationController();
