import prisma from '../utils/prisma';
import { NotFoundError, ValidationError } from '../utils/errors';

interface CreateAnimeInput {
  title: string;
  titleOriginal?: string;
  synopsis?: string;
  coverImage?: string;
  bannerImage?: string;
  type?: 'tv' | 'movie' | 'ova' | 'ona' | 'special';
  status?: 'airing' | 'completed' | 'upcoming';
  releaseYear?: number;
  studio?: string;
  genres?: string[];
}

interface ListAnimeQuery {
  page?: number;
  limit?: number;
  search?: string;
  genre?: string;
  status?: string;
  sort?: string;
  order?: 'asc' | 'desc';
}

export class AnimeService {
  async list(query: ListAnimeQuery) {
    const page = Math.max(1, query.page || 1);
    const limit = Math.min(50, Math.max(1, query.limit || 20));
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = {};

    if (query.search) {
      where.title = { contains: query.search, mode: 'insensitive' };
    }

    if (query.genre) {
      where.genres = { has: query.genre };
    }

    if (query.status) {
      where.status = query.status;
    }

    const orderBy: Record<string, string> = {};
    const sortField = query.sort || 'createdAt';
    orderBy[sortField] = query.order || 'desc';

    const [anime, total] = await Promise.all([
      prisma.anime.findMany({
        where,
        orderBy,
        skip,
        take: limit,
        select: {
          id: true,
          title: true,
          slug: true,
          coverImage: true,
          type: true,
          status: true,
          rating: true,
          genres: true,
          totalEpisodes: true,
          releaseYear: true,
        },
      }),
      prisma.anime.count({ where }),
    ]);

    return {
      data: anime,
      meta: { page, limit, total },
    };
  }

  async getById(id: string) {
    const anime = await prisma.anime.findUnique({
      where: { id },
      include: {
        seasons: {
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
        },
      },
    });

    if (!anime) {
      throw new NotFoundError('Anime bulunamadi');
    }

    return anime;
  }

  async create(input: CreateAnimeInput) {
    if (!input.title) {
      throw new ValidationError('Anime basligi zorunludur');
    }

    const slug = input.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const anime = await prisma.anime.create({
      data: {
        title: input.title,
        titleOriginal: input.titleOriginal,
        slug,
        synopsis: input.synopsis,
        coverImage: input.coverImage,
        bannerImage: input.bannerImage,
        type: input.type || 'tv',
        status: input.status || 'airing',
        releaseYear: input.releaseYear,
        studio: input.studio,
        genres: input.genres || [],
      },
    });

    return anime;
  }
}

export const animeService = new AnimeService();
