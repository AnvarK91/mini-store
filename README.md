<h1 align="center">🛒 Mini-Store E-Commerce Platform</h1>

<p align="center">
  <i>Полноценный интернет-магазин с ролевой моделью, корзиной и панелью администратора.</i>
  <br>
  <i>Проект разработан в качестве демонстрации навыков Fullstack-разработки.</i>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Redux-593D88?style=for-the-badge&logo=redux&logoColor=white" alt="Redux" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS" />
  <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="Postgres" />
  <img src="https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white" alt="Prisma" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
</p>

---

## ✨ Ключевой функционал

- 🔐 **Аутентификация & Авторизация:** Безопасная регистрация и вход с использованием JWT-токенов.
- 👥 **Ролевая система:**
  - 👤 **User:** Просмотр каталога, поиск, фильтрация по категориям, добавление товаров в корзину, оформление заказа.
  - 👑 **Admin:** Секретная панель управления (добавление, редактирование, удаление товаров).
- 🛒 **Корзина & Заказы:** Хранение корзины на сервере с привязкой к аккаунту (данные не теряются при смене устройства).
- ⚡ **Умный UI/UX:** Мгновенный пересчет стоимости заказа, красивые всплывающие уведомления об успехе/ошибках (`react-hot-toast`), отзывчивый дизайн.

---

## 🛠 Инструкция по запуску (Локально)

### Предварительные требования
Убедитесь, что на вашем компьютере установлены:
- [Node.js](https://nodejs.org/) (v18 или выше)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (для запуска базы данных PostgreSQL)

### Шаг 1: Запуск Backend (NestJS)

Откройте терминал и перейдите в папку бэкенда:
```bash
cd backend
Установите зависимости:
npm install
Настройте переменные окружения. Скопируйте файл конфигурации и укажите в нем свои данные (если требуется):
cp .env.example .env
Поднимите базу данных через Docker:
docker-compose up -d
Примените миграции Prisma для создания таблиц в базе данных:
npx prisma migrate dev
Запустите сервер:
npm run start:dev
🚀 Бэкенд будет доступен по адресу: http://localhost:3000
Шаг 2: Запуск Frontend (React)
Откройте новую вкладку терминала и перейдите в папку фронтенда:

cd frontend
Установите зависимости:


npm install
Запустите сервер разработки:

npm run dev
🖥 Фронтенд будет доступен по адресу: http://localhost:5173

🔐 Тестовые данные для входа
Для быстрой проверки функционала вы можете использовать заранее подготовленные аккаунты:
Роль,Email,Пароль,Доступ
Admin,admin@G.com,adminG,Полный доступ (управление товарами)
User,user2@mail.com,user2026,"Базовый доступ (покупки, корзина)"

made by Anvar
