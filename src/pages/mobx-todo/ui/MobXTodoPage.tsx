import { MobXTodoList, TodoStoreProvider } from '@/features/todo-mobx';
import { TEST_IDS } from '@/shared/config';

export function MobXTodoPage() {
	return (
		<main data-testid={TEST_IDS.mobxTodoPage}>
			<h1 className="mb-4 text-2xl font-bold">MobX Todo</h1>
			<TodoStoreProvider>
				<MobXTodoList />
			</TodoStoreProvider>
		</main>
	);
}
