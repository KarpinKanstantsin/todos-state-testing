import { useShallow } from 'zustand/react/shallow';
import type { TodoFilter, TodoId } from '@/entities/todo';
import {
	useTodoStore,
	selectFilteredTodos,
	selectStats,
} from '../model';

export const useZustandTodo = () => {
	const filter = useTodoStore((state) => state.filter);
	const filteredTodos = useTodoStore(useShallow(selectFilteredTodos));
	const stats = useTodoStore(useShallow(selectStats));
	const addTodo = useTodoStore((state) => state.addTodo);
	const toggleTodo = useTodoStore((state) => state.toggleTodo);
	const deleteTodo = useTodoStore((state) => state.deleteTodo);
	const setFilter = useTodoStore((state) => state.setFilter);
	const clearCompleted = useTodoStore((state) => state.clearCompleted);

	const handleAddTodo = (title: string) => {
		addTodo(title);
	};

	const handleToggleTodo = (id: TodoId) => {
		toggleTodo(id);
	};

	const handleDeleteTodo = (id: TodoId) => {
		deleteTodo(id);
	};

	const handleFilterChange = (nextFilter: TodoFilter) => {
		setFilter(nextFilter);
	};

	const handleClearCompleted = () => {
		clearCompleted();
	};

	return {
		filter,
		filteredTodos,
		stats,
		handleAddTodo,
		handleToggleTodo,
		handleDeleteTodo,
		handleFilterChange,
		handleClearCompleted,
	};
};
