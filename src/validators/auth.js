// Валидаторы входных данных для регистрации и входа.
import { z } from 'zod';
import AppError from '../utils/appError.js';

export function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const message = result.error.issues[0]?.message || 'Некорректные данные запроса';
      return next(new AppError(message, 400));
    }

    req.body = result.data;
    next();
  };
}

export const registerSchema = z.object({
  email: z.string().email('Введите корректный email'),
  password: z.string().min(8, 'Пароль должен содержать минимум 8 символов'),
  name: z.string().min(1, 'Имя не должно быть пустым').optional(),
});

export const loginSchema = z.object({
  email: z.string().email('Введите корректный email'),
  password: z.string().min(8, 'Пароль должен содержать минимум 8 символов'),
});
