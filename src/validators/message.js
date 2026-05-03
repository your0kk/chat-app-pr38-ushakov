// Валидатор создания сообщения.
import { z } from 'zod';

export const createMessageSchema = z.object({
  content: z.string().min(1, 'Сообщение не должно быть пустым').max(2000),
});
