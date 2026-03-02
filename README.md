# Shopping Carts App

SPA приложение для работы с корзинами пользователей на основе DummyJSON API.

## Tech Stack

- React 19 + Vite + TypeScript
- @tanstack/react-query - управление данными
- @emotion/styled - стилизация
- Zustand - глобальное состояние
- react-router-dom - роутинг
- axios - HTTP клиент
- Vitest + MSW + Testing Library - тестирование

## Функционал

- Просмотр списка корзин с пагинацией
- Детали корзины с информацией о товарах
- Редактирование количества товаров
- Удаление товаров из корзины
- Сортировка по ID, сумме, количеству товаров, userId
- Сохранение состояния при навигации
- Обработка ошибок с retry
- Оптимистичные обновления

## Установка и запуск

```bash
pnpm install
pnpm run dev
```

## Тесты

```bash
pnpm test
```

## Сборка

```bash
pnpm run build
```

## API

- GET /carts - список корзин
- GET /carts/:id - детали корзины
- PUT /carts/:id - обновление корзины
