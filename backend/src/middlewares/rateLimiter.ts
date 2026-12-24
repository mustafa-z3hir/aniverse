import rateLimit from 'express-rate-limit';

export const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 dakika
  max: 100, // IP basina maksimum istek
  message: {
    success: false,
    message: 'Cok fazla istek gonderdiniz, lutfen 15 dakika sonra tekrar deneyin',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10, // Auth endpoint'leri icin daha siki limit
  message: {
    success: false,
    message: 'Cok fazla giris denemesi, lutfen daha sonra tekrar deneyin',
  },
  standardHeaders: true,
  legacyHeaders: false,
});
