import { Response, NextFunction } from 'express';
import { watchService } from '../services/watch.service';
import { AuthRequest } from '../middlewares/auth';

export class WatchController {
  async saveProgress(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await watchService.saveProgress(req.userId!, req.body);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  async getHistory(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const history = await watchService.getHistory(req.userId!);
      res.status(200).json({ success: true, data: history });
    } catch (error) {
      next(error);
    }
  }

  async getContinueWatching(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await watchService.getContinueWatching(req.userId!);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }
}

export const watchController = new WatchController();
