import prisma from '../utils/prisma';
import { ValidationError } from '../utils/errors';

interface ProgressInput {
  episodeId: string;
  currentTime: number;
  duration: number;
}

export class WatchService {
  async saveProgress(userId: string, input: ProgressInput) {
    const { episodeId, currentTime, duration } = input;

    if (!episodeId || currentTime === undefined || !duration) {
      throw new ValidationError('Bolum ID, mevcut sure ve toplam sure zorunludur');
    }

    const episode = await prisma.episode.findUnique({
      where: { id: episodeId },
      select: { animeId: true },
    });

    if (!episode) {
      throw new ValidationError('Gecersiz bolum ID');
    }

    const percentage = Math.min(100, (currentTime / duration) * 100);
    const completed = percentage >= 90;

    const progress = await prisma.watchProgress.upsert({
      where: {
        userId_episodeId: { userId, episodeId },
      },
      create: {
        userId,
        episodeId,
        animeId: episode.animeId,
        currentTime,
        duration,
        percentage,
        completed,
        lastWatchedAt: new Date(),
      },
      update: {
        currentTime,
        duration,
        percentage,
        completed,
        lastWatchedAt: new Date(),
      },
    });

    // XP kazan (her 5 dakika izleme = 5 XP)
    let xpEarned = 0;
    if (completed) {
      xpEarned = 25;
      await prisma.user.update({
        where: { id: userId },
        data: { xp: { increment: xpEarned } },
      });
      await prisma.xPLog.create({
        data: { userId, amount: xpEarned, reason: 'Bolum tamamlandi' },
      });
    }

    return { percentage: progress.percentage, completed: progress.completed, xpEarned };
  }

  async getHistory(userId: string) {
    const history = await prisma.watchProgress.findMany({
      where: { userId },
      orderBy: { lastWatchedAt: 'desc' },
      take: 50,
      include: {
        episode: {
          select: { number: true, title: true },
        },
        anime: {
          select: { title: true, coverImage: true },
        },
      },
    });

    return history.map((h) => ({
      episodeId: h.episodeId,
      animeTitle: h.anime.title,
      episodeNumber: h.episode.number,
      episodeTitle: h.episode.title,
      percentage: h.percentage,
      lastWatchedAt: h.lastWatchedAt,
      coverImage: h.anime.coverImage,
    }));
  }

  async getContinueWatching(userId: string) {
    // Son izlenen ve tamamlanmamis anime'leri getir
    const recentProgress = await prisma.watchProgress.findMany({
      where: {
        userId,
        completed: false,
      },
      orderBy: { lastWatchedAt: 'desc' },
      take: 10,
      include: {
        episode: {
          select: { id: true, number: true, title: true },
        },
        anime: {
          select: { id: true, title: true, coverImage: true },
        },
      },
    });

    // Anime bazinda gruplama (her anime icin son izlenen bolum)
    const animeMap = new Map<string, typeof recentProgress[0]>();
    for (const progress of recentProgress) {
      if (!animeMap.has(progress.animeId)) {
        animeMap.set(progress.animeId, progress);
      }
    }

    const results = [];
    for (const progress of animeMap.values()) {
      // Sonraki bolumu bul
      const nextEpisode = await prisma.episode.findFirst({
        where: {
          animeId: progress.animeId,
          number: { gt: progress.episode.number },
        },
        orderBy: { number: 'asc' },
        select: { id: true, number: true, title: true },
      });

      results.push({
        animeId: progress.anime.id,
        animeTitle: progress.anime.title,
        coverImage: progress.anime.coverImage,
        lastEpisode: {
          id: progress.episode.id,
          number: progress.episode.number,
          title: progress.episode.title,
          percentage: progress.percentage,
          currentTime: progress.currentTime,
        },
        nextEpisode: nextEpisode || null,
      });
    }

    return results;
  }
}

export const watchService = new WatchService();
