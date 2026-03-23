# Router Menu

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-router--menu-2ea44f?logo=githubpages&logoColor=white)](https://madmaxim22.github.io/router-menu/)

Небольшой учебный проект на React + TypeScript, который демонстрирует базовую навигацию с помощью React Router и активные пункты меню.

## Функциональность

- маршрутизация между страницами: `Главная`, `Дрифт-такси`, `Time Attack`, `Forza Karting`;
- подсветка активного пункта меню через `NavLink`;
- страница `404` для несуществующих маршрутов;
- поддержка деплоя на GitHub Pages (используется `basename="/router-menu"`).

## Технологии

- React 19
- TypeScript
- Vite
- React Router 7
- ESLint

## Запуск проекта

1. Установить зависимости:

```bash
npm install
```

2. Запустить проект в режиме разработки:

```bash
npm run dev
```

3. Собрать production-версию:

```bash
npm run build
```

4. Локально проверить production-сборку:

```bash
npm run preview
```

## Проверка кода

```bash
npm run lint
```

## Структура страниц

- `/` — главная страница;
- `/drift` — страница «Дрифт»;
- `/timeattack` — страница «Time Attack»;
- `/forza` — страница «Forza»;
- `*` — страница `404`.
