# Chat API

Практическое занятие №8: **Интеграция Express API и Prisma: создание моделей, миграции, CRUD-операции**.

Студент: **Ушаков Юрий Сергеевич**  
Группа: **ПР-25.106**

## Состав проекта

Проект реализует backend для чат-приложения:

- регистрация, вход и выход пользователя через Supabase Auth;
- модели Prisma: `User`, `Room`, `Message`, `RoomMember`;
- миграция PostgreSQL через Prisma;
- CRUD-операции с комнатами;
- отправка и получение сообщений;
- проверка JWT-токена через middleware;
- валидация входных данных через Zod;
- Swagger-документация и Postman-коллекция.

## Запуск

```bash
npm install
cp .env.example .env
# заполнить .env данными из Supabase
npm run prisma:migrate
npm run prisma:generate
npm run dev
```

Swagger будет доступен по адресу:

```text
http://localhost:3000/api/docs
```

Postman-коллекция находится в файле `postman_collection.json`.
