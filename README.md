# Todo State/Testing

Три todo-листа на **Jotai**, **Zustand** и **MobX** с тестами (Jest + RTL + Playwright) и FSD-архитектурой.

## Команды

| Команда | Описание |
|---------|----------|
| `npm run dev` | Dev-сервер (http://localhost:5173) |
| `npm run build` | Production-сборка |
| `npm test` | Jest (unit + integration) |
| `npm run test:watch` | Jest в watch-режиме |
| `npm run test:coverage` | Jest с отчётом покрытия |
| `npm run test:e2e` | Playwright e2e |
| `npm run test:e2e:ui` | Playwright UI mode |

## Структура (FSD)

```
src/
  app/          — роутер, глобальные стили
  pages/        — home, jotai-todo, zustand-todo, mobx-todo
  features/     — todo-jotai, todo-zustand, todo-mobx (WIP)
  entities/     — todo (WIP)
  shared/       — ui, config, lib
tests/
  e2e/          — Playwright specs (WIP)
```
