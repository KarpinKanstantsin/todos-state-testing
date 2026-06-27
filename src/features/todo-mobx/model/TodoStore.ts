import { makeAutoObservable } from 'mobx';
import {
	createTodo,
	filterTodos,
	getTodoStats,
	type Todo,
	type TodoFilter,
	type TodoId,
	type TodoStats,
} from '@/entities/todo';
import { readJson, writeJson } from '@/shared/lib';
import { MOBX_STORAGE_KEY } from './constants';

export class TodoStore {
	todos: Todo[] = [];
	filter: TodoFilter = 'all';

	constructor() {
		makeAutoObservable(this);
		this.hydrate();
	}

	hydrate() {
		this.todos = readJson<Todo[]>(MOBX_STORAGE_KEY, []);
	}

	private persist() {
		writeJson(MOBX_STORAGE_KEY, this.todos);
	}

	get filteredTodos() {
		return filterTodos(this.todos, this.filter);
	}

	get stats(): TodoStats {
		return getTodoStats(this.todos);
	}

	addTodo(title: string) {
		const todo = createTodo({ title });
		if (!todo) return;
		this.todos.push(todo);
		this.persist();
	}

	toggleTodo(id: TodoId) {
		const todo = this.todos.find((item) => item.id === id);
		if (!todo) return;
		todo.completed = !todo.completed;
		this.persist();
	}

	deleteTodo(id: TodoId) {
		this.todos = this.todos.filter((item) => item.id !== id);
		this.persist();
	}

	setFilter(filter: TodoFilter) {
		this.filter = filter;
	}

	clearCompleted() {
		this.todos = this.todos.filter((item) => !item.completed);
		this.persist();
	}
}
