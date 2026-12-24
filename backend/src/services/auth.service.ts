import bcrypt from 'bcrypt';
import prisma from '../utils/prisma';
import { generateToken } from '../utils/jwt';
import { ConflictError, UnauthorizedError, ValidationError } from '../utils/errors';

interface RegisterInput {
  email: string;
  username: string;
  password: string;
  displayName?: string;
}

interface LoginInput {
  email: string;
  password: string;
}

export class AuthService {
  async register(input: RegisterInput) {
    const { email, username, password, displayName } = input;

    if (!email || !username || !password) {
      throw new ValidationError('E-posta, kullanici adi ve sifre zorunludur');
    }

    if (password.length < 6) {
      throw new ValidationError('Sifre en az 6 karakter olmalidir');
    }

    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { username }],
      },
    });

    if (existingUser) {
      if (existingUser.email === email) {
        throw new ConflictError('Bu e-posta adresi zaten kayitli');
      }
      throw new ConflictError('Bu kullanici adi zaten alinmis');
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        email,
        username,
        passwordHash,
        displayName: displayName || username,
      },
      select: {
        id: true,
        email: true,
        username: true,
        displayName: true,
        role: true,
        level: true,
        xp: true,
        avatar: true,
        createdAt: true,
      },
    });

    const token = generateToken({ userId: user.id, role: user.role });

    return { user, token };
  }

  async login(input: LoginInput) {
    const { email, password } = input;

    if (!email || !password) {
      throw new ValidationError('E-posta ve sifre zorunludur');
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedError('E-posta veya sifre hatali');
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedError('E-posta veya sifre hatali');
    }

    const token = generateToken({ userId: user.id, role: user.role });

    return {
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        displayName: user.displayName,
        role: user.role,
        level: user.level,
        xp: user.xp,
        avatar: user.avatar,
        createdAt: user.createdAt,
      },
      token,
    };
  }

  async getMe(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        username: true,
        displayName: true,
        avatar: true,
        bio: true,
        role: true,
        level: true,
        xp: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new UnauthorizedError('Kullanici bulunamadi');
    }

    return user;
  }
}

export const authService = new AuthService();
