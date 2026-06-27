import type { TodoFilter, TodoId } from '@/entities/todo';
import { useTodoStoreContext } from '../model';

export const useMobxTodo = () => {
	const store = useTodoStoreContext();

	const handleAddTodo = (title: string) => {
		store.addTodo(title);
	};

	const handleToggleTodo = (id: TodoId) => {
		store.toggleTodo(id);
	};

	const handleDeleteTodo = (id: TodoId) => {
		store.deleteTodo(id);
	};

	const handleFilterChange = (nextFilter: TodoFilter) => {
		store.setFilter(nextFilter);
	};

	const handleClearCompleted = () => {
		store.clearCompleted();
	};

	return {
		filter: store.filter,
		filteredTodos: store.filteredTodos,
		stats: store.stats,
		handleAddTodo,
		handleToggleTodo,
		handleDeleteTodo,
		handleFilterChange,
		handleClearCompleted,
	};
};
