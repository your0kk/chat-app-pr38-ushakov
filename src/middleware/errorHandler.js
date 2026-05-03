// Глобальный обработчик ошибок Express.
export default function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;

  if (statusCode >= 500) {
    console.error('Необработанная ошибка:', err);
  }

  res.status(statusCode).json({
    status: err.status || 'error',
    message: err.message || 'Что-то пошло не так. Попробуйте позже.',
  });
}
