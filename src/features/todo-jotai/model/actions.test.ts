import type { Todo } from '@/entities/todo';
import { todosAtom } from './atoms';
import { addTodoAction, toggleTodoAction, clearCompletedAction } from './actions';

const activeTodo: Todo = {
	id: '1',
	title: 'Task-1',
	completed: false,
	createdAt: 1,
};

const completedTodo: Todo = {
	id: '2',
	title: 'Task-2',
	completed: true,
	createdAt: 2,
};

describe('jotai todo actions', () => {
	afterEach(() => {
		jest.restoreAllMocks();
	});

	it('addTodoAction sets todosAtom with new todo', () => {
		jest.spyOn(crypto, 'randomUUID').mockReturnValue('1-2-3-4-5');

		const get = jest.fn().mockReturnValue([]);
		const set = jest.fn();

		addTodoAction(get, set, '  Task-1  ');

		expect(set).toHaveBeenCalledWith(
			todosAtom,
			[
				expect.objectContaining({
					id: '1-2-3-4-5',
					title: 'Task-1',
					completed: false,
				}),
			],
		);
	});

	it('toggleTodoAction toggles completed flag', () => {
		const get = jest.fn().mockReturnValue([activeTodo]);
		const set = jest.fn();

		toggleTodoAction(get, set, '1');

		expect(set).toHaveBeenCalledWith(todosAtom, [
			{ ...activeTodo, completed: true },
		]);
	});

	it('clearCompletedAction removes completed todos', () => {
		const get = jest.fn().mockReturnValue([activeTodo, completedTodo]);
		const set = jest.fn();

		clearCompletedAction(get, set);

		expect(set).toHaveBeenCalledWith(todosAtom, [activeTodo]);
	});
});
