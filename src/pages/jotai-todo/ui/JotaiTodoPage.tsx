import { TEST_IDS } from '@/shared/config';

export function JotaiTodoPage() {
  return (
    <main data-testid={TEST_IDS.jotaiTodoPage}>
      <h1 className="mb-2 text-2xl font-bold">Jotai Todo</h1>
      <p className="text-gray-600">WIP — реализация в Фазе 2</p>
    </main>
  );
}
