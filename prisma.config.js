// Конфигурация Prisma CLI: путь к схеме, генератор и строка подключения.
import { defineConfig } from 'prisma/config';
import 'dotenv/config';

export default defineConfig({
  schema: './src/prisma/schema/schema.prisma',
  generator: {
    output: './src/prisma/generated',
  },
  datasource: {
    provider: 'postgresql',
    url: process.env.DIRECT_URL,
  },
});
