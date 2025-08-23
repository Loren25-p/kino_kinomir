# 🎬 Kino Kinomir - Онлайн Кинотеатр

Современный онлайн-кинотеатр с упором на производительность, чистую архитектуру и отличный пользовательский опыт.

## 🚀 Особенности

- **Высокая производительность**: Lighthouse Performance ≥ 95 (Desktop), ≥ 90 (Mobile)
- **Современный UI/UX**: shadcn/ui + TailwindCSS + Framer Motion
- **Видеоплеер**: HLS/DASH поддержка, субтитры, выбор качества
- **SSR**: Быстрая загрузка и SEO оптимизация
- **Мультиязычность**: Русский и английский языки
- **Тёмная/светлая тема**: Автоматическое переключение
- **Адаптивный дизайн**: Оптимизация для всех устройств

## 🏗️ Архитектура

```
kino_kinomir/
├── frontend/          # React 18 + Vite + TypeScript
├── backend/           # NestJS + PostgreSQL + Prisma
├── docker-compose.yml # Разработка окружение
└── README.md
```

## 🛠️ Технологический стек

### Frontend
- **React 18** с Concurrent Features
- **Vite** для быстрой сборки
- **TypeScript** для типобезопасности
- **TailwindCSS** + **shadcn/ui** для UI компонентов
- **React Router v6** для маршрутизации
- **Framer Motion** для анимаций
- **React Query** для управления состоянием
- **HLS.js** + **Shaka Player** для видео

### Backend
- **NestJS** фреймворк
- **PostgreSQL** база данных
- **Prisma** ORM
- **Redis** кэширование
- **MinIO** объектное хранилище
- **JWT** аутентификация

## 📋 Требования

- Node.js 18+
- Docker & Docker Compose
- npm 9+

## 🚀 Быстрый старт

### 1. Клонирование и установка

```bash
git clone <repository-url>
cd kino_kinomir
npm install
```

### 2. Запуск через Docker (рекомендуется)

```bash
# Запуск всех сервисов
npm run docker:up

# Или по отдельности
docker-compose up -d postgres redis minio
docker-compose up -d backend
docker-compose up -d frontend
```

### 3. Запуск локально

```bash
# Backend
cd backend
npm install
npm run start:dev

# Frontend (в новом терминале)
cd frontend
npm install
npm run dev
```

## 🌐 Доступные сервисы

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **PostgreSQL**: localhost:5432
- **Redis**: localhost:6379
- **MinIO Console**: http://localhost:9001

## 📁 Структура проекта

### Frontend
```
frontend/
├── src/
│   ├── components/     # UI компоненты
│   ├── pages/         # Страницы приложения
│   ├── hooks/         # Кастомные хуки
│   ├── services/      # API сервисы
│   ├── stores/        # Состояние приложения
│   ├── types/         # TypeScript типы
│   └── utils/         # Утилиты
├── public/            # Статические файлы
└── vite.config.ts     # Конфигурация Vite
```

### Backend
```
backend/
├── src/
│   ├── modules/       # NestJS модули
│   ├── common/        # Общие утилиты
│   ├── config/        # Конфигурация
│   └── main.ts        # Точка входа
├── prisma/            # Схема базы данных
└── test/              # Тесты
```

## 🧪 Тестирование

```bash
# Все тесты
npm run test

# Frontend тесты
npm run test:frontend

# Backend тесты
npm run test:backend
```

## 🔧 Разработка

### Линтинг и форматирование

```bash
# Проверка кода
npm run lint

# Автоформатирование
npm run format
```

### Сборка

```bash
# Разработка
npm run dev

# Продакшн сборка
npm run build
```

## 📊 Производительность

- **Lighthouse Performance**: ≥ 95 (Desktop), ≥ 90 (Mobile)
- **TTI**: < 2.5s на 4G
- **LCP**: < 2.5s
- **TTFB**: < 200ms
- **Bundle size**: ≤ 180KB gz (initial)

## 🔐 Безопасность

- JWT токены с refresh механизмом
- HTTP-only cookies
- CORS настройки
- Валидация входных данных
- Rate limiting

## 🌍 Интернационализация

- Поддержка русского и английского языков
- Автоматическое определение языка
- Локализованные даты и числа

## 🎨 UI/UX

- Современный Material Design 3
- Тёмная и светлая темы
- Адаптивный дизайн
- Плавные анимации
- Доступность (WCAG 2.1 AA)

## 📱 Видеоплеер

- HLS/DASH поддержка
- Адаптивное качество
- Субтитры (VTT/SRT)
- Picture-in-Picture
- Скорость воспроизведения
- Превью по таймкодам

## 🚀 Развёртывание

### Production

```bash
# Сборка
npm run build

# Docker production
docker-compose -f docker-compose.prod.yml up -d
```

### CI/CD

GitHub Actions настроены для:
- Автоматического тестирования
- Сборки и деплоя
- Проверки качества кода

## 🤝 Вклад в проект

1. Fork репозитория
2. Создайте feature branch
3. Commit изменения
4. Push в branch
5. Создайте Pull Request

## 📄 Лицензия

MIT License

## 🆘 Поддержка

- Создайте Issue для багов
- Обсуждения в Discussions
- Документация в Wiki

---

**Kino Kinomir** - Создано с ❤️ для любителей кино
