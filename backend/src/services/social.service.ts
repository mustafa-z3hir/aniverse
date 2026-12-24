import prisma from '../utils/prisma';
import { ValidationError, NotFoundError, ConflictError } from '../utils/errors';

interface CreateCommentInput {
  episodeId: string;
  content: string;
  spoiler?: boolean;
}

export class SocialService {
  async createComment(userId: string, input: CreateCommentInput) {
    const { episodeId, content, spoiler } = input;

    if (!episodeId || !content) {
      throw new ValidationError('Bolum ID ve yorum icerigi zorunludur');
    }

    if (content.length > 1000) {
      throw new ValidationError('Yorum en fazla 1000 karakter olabilir');
    }

    const episode = await prisma.episode.findUnique({ where: { id: episodeId } });
    if (!episode) {
      throw new NotFoundError('Bolum bulunamadi');
    }

    const comment = await prisma.comment.create({
      data: {
        userId,
        episodeId,
        content,
        spoiler: spoiler || false,
      },
      include: {
        user: {
          select: { id: true, username: true, avatar: true },
        },
      },
    });

    // XP kazan
    await prisma.user.update({
      where: { id: userId },
      data: { xp: { increment: 5 } },
    });
    await prisma.xPLog.create({
      data: { userId, amount: 5, reason: 'Yorum yazildi' },
    });

    // Aktivite akisina ekle
    await prisma.activityFeed.create({
      data: {
        userId,
        type: 'comment',
        targetId: comment.id,
        metadata: { episodeId, animeId: episode.animeId },
      },
    });

    return comment;
  }

  async getComments(episodeId: string, page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;

    const [comments, total] = await Promise.all([
      prisma.comment.findMany({
        where: { episodeId },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: {
          user: {
            select: { id: true, username: true, avatar: true },
          },
          replies: {
            include: {
              user: {
                select: { id: true, username: true, avatar: true },
              },
            },
            orderBy: { createdAt: 'asc' },
          },
        },
      }),
      prisma.comment.count({ where: { episodeId } }),
    ]);

    return { data: comments, meta: { page, limit, total } };
  }

  async addFriend(requesterId: string, addresseeId: string) {
    if (requesterId === addresseeId) {
      throw new ValidationError('Kendinize arkadaslik istegi gonderemezsiniz');
    }

    const addressee = await prisma.user.findUnique({ where: { id: addresseeId } });
    if (!addressee) {
      throw new NotFoundError('Kullanici bulunamadi');
    }

    const existing = await prisma.friend.findFirst({
      where: {
        OR: [
          { requesterId, addresseeId },
          { requesterId: addresseeId, addresseeId: requesterId },
        ],
      },
    });

    if (existing) {
      throw new ConflictError('Arkadaslik istegi zaten mevcut');
    }

    const friend = await prisma.friend.create({
      data: { requesterId, addresseeId },
    });

    return friend;
  }

  async getFeed(userId: string, page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;

    // Takip edilen kullanicilarin aktivitelerini getir
    const following = await prisma.follow.findMany({
      where: { followerId: userId },
      select: { followingId: true },
    });

    const followingIds = following.map((f) => f.followingId);
    followingIds.push(userId); // Kendi aktivitelerini de goster

    const [feed, total] = await Promise.all([
      prisma.activityFeed.findMany({
        where: { userId: { in: followingIds } },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: {
          user: {
            select: { id: true, username: true, avatar: true },
          },
        },
      }),
      prisma.activityFeed.count({ where: { userId: { in: followingIds } } }),
    ]);

    return { data: feed, meta: { page, limit, total } };
  }
}

export const socialService = new SocialService();
