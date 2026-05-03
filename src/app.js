// Основной файл Express-приложения: middleware, маршруты и Swagger.
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import config from './config.js';
import errorHandler from './middleware/errorHandler.js';
import authRouter from './routes/auth.js';
import roomsRouter from './routes/rooms.js';
import messagesRouter from './routes/messages.js';
import { swaggerUi, spec } from '../docs/swagger.js';

const app = express();

// Ограничение частоты запросов защищает API от простого перебора.
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});

app.use(helmet());
app.use(cors(config.cors));
app.use(express.json());
app.use(limiter);

app.use('/api/auth', authRouter);
app.use('/api/rooms', roomsRouter);
app.use('/api/rooms', messagesRouter);
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(spec));

// Глобальный обработчик ошибок подключается последним.
app.use(errorHandler);

export default app;
