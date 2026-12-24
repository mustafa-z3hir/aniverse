import { Request, Response, NextFunction } from 'express';
import { animeService } from '../services/anime.service';
import { AuthRequest } from '../middlewares/auth';

export class AnimeController {
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await animeService.list({
        page: req.query.page ? parseInt(req.query.page as string) : undefined,
        limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
        search: req.query.search as string,
        genre: req.query.genre as string,
        status: req.query.status as string,
        sort: req.query.sort as string,
        order: req.query.order as 'asc' | 'desc',
      });
      res.status(200).json({ success: true, ...result });
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const anime = await animeService.getById(req.params.id);
      res.status(200).json({ success: true, data: anime });
    } catch (error) {
      next(error);
    }
  }

  async create(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const anime = await animeService.create(req.body);
      res.status(201).json({ success: true, data: anime });
    } catch (error) {
      next(error);
    }
  }
}

export const animeController = new AnimeController();
