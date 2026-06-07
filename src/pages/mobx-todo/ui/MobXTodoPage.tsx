import { TEST_IDS } from '@/shared/config';

export function MobXTodoPage() {
  return (
    <main data-testid={TEST_IDS.mobxTodoPage}>
      <h1 className="mb-2 text-2xl font-bold">MobX Todo</h1>
      <p className="text-gray-600">WIP — реализация в Фазе 4</p>
    </main>
  );
}
