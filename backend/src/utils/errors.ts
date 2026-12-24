export class AppError extends Error {
  public statusCode: number;
  public isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export class NotFoundError extends AppError {
  constructor(message: string = 'Kaynak bulunamadi') {
    super(message, 404);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message: string = 'Yetkisiz erisim') {
    super(message, 401);
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string = 'Bu islemi yapmaya yetkiniz yok') {
    super(message, 403);
  }
}

export class ConflictError extends AppError {
  constructor(message: string = 'Kaynak zaten mevcut') {
    super(message, 409);
  }
}

export class ValidationError extends AppError {
  constructor(message: string = 'Gecersiz veri') {
    super(message, 400);
  }
}
