import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
	createTodo,
	filterTodos,
	getTodoStats,
	type Todo,
	type TodoFilter,
	type TodoId,
	type TodoStats,
} from '@/entities/todo';
import { ZUSTAND_STORAGE_KEY } from './constants';

type TodoState = {
	todos: Todo[];
	filter: TodoFilter;
};

type TodoActions = {
	addTodo: (title: string) => void;
	toggleTodo: (id: TodoId) => void;
	deleteTodo: (id: TodoId) => void;
	setFilter: (filter: TodoFilter) => void;
	clearCompleted: () => void;
};

export type TodoStore = TodoState & TodoActions;

export const selectFilteredTodos = (state: TodoStore) =>
	filterTodos(state.todos, state.filter);

export const selectStats = (state: TodoStore): TodoStats =>
	getTodoStats(state.todos);

export const useTodoStore = create<TodoStore>()(
	persist(
		(set, get) => ({
			todos: [],
			filter: 'all',
			addTodo: (title) => {
				const todo = createTodo({ title });
				if (!todo) return;
				set({ todos: [...get().todos, todo] });
			},
			toggleTodo: (id) => {
				set({
					todos: get().todos.map((todo) =>
						todo.id === id ? { ...todo, completed: !todo.completed } : todo,
					),
				});
			},
			deleteTodo: (id) => {
				set({ todos: get().todos.filter((todo) => todo.id !== id) });
			},
			setFilter: (filter) => {
				set({ filter });
			},
			clearCompleted: () => {
				set({ todos: get().todos.filter((todo) => !todo.completed) });
			},
		}),
		{
			name: ZUSTAND_STORAGE_KEY,
			partialize: (state) => ({ todos: state.todos }),
		},
	),
);
