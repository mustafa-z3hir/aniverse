import { Request, Response, NextFunction } from 'express';
import { episodeService } from '../services/episode.service';

export class EpisodeController {
  async getByAnimeId(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const episodes = await episodeService.getByAnimeId(req.params.id);
      res.status(200).json({ success: true, data: episodes });
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const episode = await episodeService.getById(req.params.id);
      res.status(200).json({ success: true, data: episode });
    } catch (error) {
      next(error);
    }
  }
}

export const episodeController = new EpisodeController();
