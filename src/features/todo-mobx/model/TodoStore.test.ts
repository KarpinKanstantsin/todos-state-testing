import { TodoStore } from './TodoStore';
import { MOBX_STORAGE_KEY } from './constants';

describe('mobx TodoStore', () => {
	beforeEach(() => {
		localStorage.clear();
	});

	afterEach(() => {
		jest.restoreAllMocks();
	});

	it('adds todo with trimmed title', () => {
		jest.spyOn(crypto, 'randomUUID').mockReturnValue('00000000-0000-4000-8000-000000000001');
		const store = new TodoStore();

		store.addTodo('  Task-1  ');

		expect(store.todos).toEqual([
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
		const store = new TodoStore();

		store.addTodo('Task-1');
		store.addTodo('Task-2');
		store.toggleTodo('00000000-0000-4000-8000-000000000001');
		store.setFilter('completed');

		expect(store.filteredTodos).toHaveLength(1);
		expect(store.filteredTodos[0]?.title).toBe('Task-1');
		expect(store.stats).toEqual({
			total: 2,
			active: 1,
			completed: 1,
		});
	});

	it('persists todos to localStorage', () => {
		jest.spyOn(crypto, 'randomUUID').mockReturnValue('00000000-0000-4000-8000-000000000001');
		const store = new TodoStore();

		store.addTodo('Task-1');

		const raw = localStorage.getItem(MOBX_STORAGE_KEY);
		expect(raw).toContain('Task-1');
	});
});
