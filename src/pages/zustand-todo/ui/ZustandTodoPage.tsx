import { TEST_IDS } from '@/shared/config';

export function ZustandTodoPage() {
  return (
    <main data-testid={TEST_IDS.zustandTodoPage}>
      <h1 className="mb-2 text-2xl font-bold">Zustand Todo</h1>
      <p className="text-gray-600">WIP — реализация в Фазе 3</p>
    </main>
  );
}
