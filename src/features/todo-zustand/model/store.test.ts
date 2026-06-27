import { useTodoStore, selectFilteredTodos, selectStats } from './store';

describe('zustand todo store', () => {
	beforeEach(() => {
		useTodoStore.setState({ todos: [], filter: 'all' });
		localStorage.clear();
	});

	afterEach(() => {
		jest.restoreAllMocks();
	});

	it('adds todo with trimmed title', () => {
		jest.spyOn(crypto, 'randomUUID').mockReturnValue('00000000-0000-4000-8000-000000000001');

		useTodoStore.getState().addTodo('  Task-1  ');

		expect(useTodoStore.getState().todos).toEqual([
			expect.objectContaining({
				id: '00000000-0000-4000-8000-000000000001',
				title: 'Task-1',
				completed: false,
			}),
		]);
	});

	it('toggles and filters todos', () => {
		jest.spyOn(crypto, 'randomUUID')
			.mockReturnValueOnce('00000000-0000-4000-8000-000000000001')
			.mockReturnValueOnce('00000000-0000-4000-8000-000000000002');

		const { addTodo, toggleTodo, setFilter } = useTodoStore.getState();

		addTodo('Task-1');
		addTodo('Task-2');
		toggleTodo('00000000-0000-4000-8000-000000000001');
		setFilter('completed');

		const state = useTodoStore.getState();
		expect(selectFilteredTodos(state)).toHaveLength(1);
		expect(selectFilteredTodos(state)[0]?.title).toBe('Task-1');
		expect(selectStats(state)).toEqual({
			total: 2,
			active: 1,
			completed: 1,
		});
	});

	it('clears completed todos', () => {
		jest.spyOn(crypto, 'randomUUID')
			.mockReturnValueOnce('00000000-0000-4000-8000-000000000001')
			.mockReturnValueOnce('00000000-0000-4000-8000-000000000002');

		const { addTodo, toggleTodo, clearCompleted } = useTodoStore.getState();

		addTodo('Task-1');
		addTodo('Task-2');
		toggleTodo('00000000-0000-4000-8000-000000000002');
		clearCompleted();

		expect(useTodoStore.getState().todos).toHaveLength(1);
		expect(useTodoStore.getState().todos[0]?.title).toBe('Task-1');
	});
});
