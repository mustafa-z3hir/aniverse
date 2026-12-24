import prisma from '../utils/prisma';
import { NotFoundError } from '../utils/errors';

export class GamificationService {
  async getUserStats(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { level: true, xp: true },
    });

    if (!user) {
      throw new NotFoundError('Kullanici bulunamadi');
    }

    const [episodesWatched, animeCompleted, commentsWritten, badgeCount, totalWatchTime] =
      await Promise.all([
        prisma.watchProgress.count({ where: { userId, completed: true } }),
        this.getCompletedAnimeCount(userId),
        prisma.comment.count({ where: { userId } }),
        prisma.userBadge.count({ where: { userId } }),
        this.getTotalWatchTime(userId),
      ]);

    const xpToNextLevel = user.level * 500;

    return {
      level: user.level,
      xp: user.xp,
      xpToNextLevel,
      totalWatchTime,
      episodesWatched,
      animeCompleted,
      commentsWritten,
      badgeCount,
      streak: 0, // v3'te implement edilecek
    };
  }

  async getUserBadges(userId: string) {
    const badges = await prisma.userBadge.findMany({
      where: { userId },
      include: {
        badge: true,
      },
      orderBy: { earnedAt: 'desc' },
    });

    return badges.map((ub) => ({
      id: ub.badge.id,
      name: ub.badge.name,
      description: ub.badge.description,
      icon: ub.badge.icon,
      earnedAt: ub.earnedAt,
    }));
  }

  private async getCompletedAnimeCount(userId: string): Promise<number> {
    const result = await prisma.watchProgress.groupBy({
      by: ['animeId'],
      where: { userId, completed: true },
    });

    // Basit bir kontrol: anime'nin tum bolumleri izlendi mi
    let completedCount = 0;
    for (const group of result) {
      const anime = await prisma.anime.findUnique({
        where: { id: group.animeId },
        select: { totalEpisodes: true },
      });
      const watchedEpisodes = await prisma.watchProgress.count({
        where: { userId, animeId: group.animeId, completed: true },
      });
      if (anime?.totalEpisodes && watchedEpisodes >= anime.totalEpisodes) {
        completedCount++;
      }
    }

    return completedCount;
  }

  private async getTotalWatchTime(userId: string): Promise<number> {
    const result = await prisma.watchProgress.aggregate({
      where: { userId },
      _sum: { currentTime: true },
    });
    return result._sum.currentTime || 0;
  }
}

export const gamificationService = new GamificationService();
