import prisma from '../utils/prisma';
import { NotFoundError } from '../utils/errors';

export class EpisodeService {
  async getByAnimeId(animeId: string) {
    const anime = await prisma.anime.findUnique({
      where: { id: animeId },
    });

    if (!anime) {
      throw new NotFoundError('Anime bulunamadi');
    }

    const seasons = await prisma.season.findMany({
      where: { animeId },
      orderBy: { number: 'asc' },
      include: {
        episodes: {
          orderBy: { number: 'asc' },
          select: {
            id: true,
            number: true,
            title: true,
            duration: true,
            thumbnailUrl: true,
            releaseDate: true,
          },
        },
      },
    });

    return seasons.map((season) => ({
      seasonNumber: season.number,
      seasonTitle: season.title,
      episodes: season.episodes,
    }));
  }

  async getById(id: string) {
    const episode = await prisma.episode.findUnique({
      where: { id },
      include: {
        anime: {
          select: { id: true, title: true },
        },
        season: {
          select: { id: true, number: true },
        },
      },
    });

    if (!episode) {
      throw new NotFoundError('Bolum bulunamadi');
    }

    // Sonraki ve onceki bolumu bul
    const [nextEpisode, prevEpisode] = await Promise.all([
      prisma.episode.findFirst({
        where: {
          animeId: episode.animeId,
          OR: [
            { seasonId: episode.seasonId, number: { gt: episode.number } },
            { season: { number: { gt: episode.season.number } } },
          ],
        },
        orderBy: [{ season: { number: 'asc' } }, { number: 'asc' }],
        select: { id: true, number: true, title: true },
      }),
      prisma.episode.findFirst({
        where: {
          animeId: episode.animeId,
          OR: [
            { seasonId: episode.seasonId, number: { lt: episode.number } },
            { season: { number: { lt: episode.season.number } } },
          ],
        },
        orderBy: [{ season: { number: 'desc' } }, { number: 'desc' }],
        select: { id: true, number: true, title: true },
      }),
    ]);

    return {
      ...episode,
      animeTitle: episode.anime.title,
      nextEpisodeId: nextEpisode?.id || null,
      prevEpisodeId: prevEpisode?.id || null,
    };
  }
}

export const episodeService = new EpisodeService();
