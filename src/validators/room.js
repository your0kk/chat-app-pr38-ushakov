// Валидатор создания комнаты.
import { z } from 'zod';

export const createRoomSchema = z.object({
  name: z.string().min(1, 'Название комнаты не должно быть пустым').max(100),
});
