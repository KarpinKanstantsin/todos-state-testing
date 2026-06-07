# Todo State Lab

Учебный проект: три todo-листа на **Jotai**, **Zustand** и **MobX** с тестами (Jest + RTL + Playwright) и FSD-архитектурой.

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

## Учебный план

Пошаговый план реализации: [`.cursor/docs/todo-state-learning-plan.md`](../.cursor/docs/todo-state-learning-plan.md)

## Текущий статус

- [x] Фаза 0.1–0.4: scaffold, конфиги, FSD-каркас, npm scripts
- [ ] Фаза 0.5: smoke-тесты
- [ ] Фаза 1–5: см. учебный план
