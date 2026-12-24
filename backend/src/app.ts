import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { config } from './utils/config';
import { errorHandler } from './middlewares/errorHandler';
import { authRoutes } from './routes/auth.routes';
import { animeRoutes } from './routes/anime.routes';
import { episodeRoutes } from './routes/episode.routes';
import { watchRoutes } from './routes/watch.routes';
import { socialRoutes } from './routes/social.routes';
import { gamificationRoutes } from './routes/gamification.routes';

const app = express();

// Guvenlik middleware'leri
app.use(helmet());
app.use(cors({
  origin: config.frontendUrl,
  credentials: true,
}));

// Request parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Loglama
app.use(morgan('dev'));

// API Route'lari
app.use('/api/auth', authRoutes);
app.use('/api/anime', animeRoutes);
app.use('/api/episode', episodeRoutes);
app.use('/api/watch', watchRoutes);
app.use('/api/social', socialRoutes);
app.use('/api/user', gamificationRoutes);

// Saglik kontrolu
app.get('/api/health', (_req, res) => {
  res.json({ success: true, message: 'AniVerse API calisiyor', timestamp: new Date().toISOString() });
});

// Hata yonetimi
app.use(errorHandler);

export default app;
