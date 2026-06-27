import { ZustandTodoList } from '@/features/todo-zustand';
import { TEST_IDS } from '@/shared/config';

export function ZustandTodoPage() {
	return (
		<main data-testid={TEST_IDS.zustandTodoPage}>
			<h1 className="mb-4 text-2xl font-bold">Zustand Todo</h1>
			<ZustandTodoList />
		</main>
	);
}
