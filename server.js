// Входная точка приложения: запускает HTTP-сервер Express.
import app from './src/app.js';
import config from './src/config.js';

async function startServer() {
  try {
    app.listen(config.port, () => {
      console.log(`Сервер запущен на порту http://localhost:${config.port}`);
      console.log(`Документация доступна на http://localhost:${config.port}/api/docs`);
    });
  } catch (error) {
    console.error('Не удалось запустить сервер:', error);
    process.exit(1);
  }
}

startServer();
