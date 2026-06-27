import { JotaiTodoList } from '@/features/todo-jotai';
import { TEST_IDS } from '@/shared/config';

export function JotaiTodoPage() {
  return (
    <main data-testid={TEST_IDS.jotaiTodoPage}>
      <h1 className="mb-4 text-2xl font-bold">Jotai Todo</h1>
      <JotaiTodoList />
    </main>
  );
}