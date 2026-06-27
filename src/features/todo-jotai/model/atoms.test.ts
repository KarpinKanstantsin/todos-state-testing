import { createStore } from 'jotai';
import {
	filterAtom,
	filteredTodosAtom,
	todoStatsAtom,
	addTodoAtom,
	toggleTodoAtom,
} from './atoms';
import { JOTAI_STORAGE_KEY } from './constants';

describe('jotai todo atoms', () => {
	beforeEach(() => {
		localStorage.clear();
	});

	afterEach(() => {
		jest.restoreAllMocks();
	});

	it('adds and filters todos via store', () => {
		const store = createStore();

		jest.spyOn(crypto, 'randomUUID')
			.mockReturnValueOnce('00000000-0000-4000-8000-000000000001')
			.mockReturnValueOnce('00000000-0000-4000-8000-000000000002');

		store.set(addTodoAtom, 'Task-1');
		store.set(addTodoAtom, 'Task-2');
		store.set(toggleTodoAtom, '00000000-0000-4000-8000-000000000001');
		store.set(filterAtom, 'completed');

		expect(store.get(filteredTodosAtom)).toHaveLength(1);
		expect(store.get(filteredTodosAtom)[0]?.title).toBe('Task-1');
		expect(store.get(todoStatsAtom)).toEqual({
			total: 2,
			active: 1,
			completed: 1,
		});
	});

	it('persists todos to localStorage', () => {
		const store = createStore();

		jest.spyOn(crypto, 'randomUUID').mockReturnValue('00000000-0000-4000-8000-000000000001');
		store.set(addTodoAtom, 'Task-1');

		const raw = localStorage.getItem(JOTAI_STORAGE_KEY);
		expect(raw).toContain('Task-1');
	});
});
