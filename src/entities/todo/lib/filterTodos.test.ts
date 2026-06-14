import { filterTodos } from "./filterTodos";
import type { Todo } from "../model";

const createTodoFixture = (overrides: Partial<Todo> = {}): Todo => ({
    id: '1',
    title: 'Create task',
    completed: false,
    createdAt: 1_000,
    ...overrides,
});

const todosFixture: Todo[] = [
    createTodoFixture({
        id: '1',
        title: 'Active task',
        completed: false,
    }),
    createTodoFixture({
        id: '2',
        title: 'Completed task',
        completed: true,
    }),
    createTodoFixture({
        id: '3',
        title: 'Second active task',
        completed: false,
    }),
];

describe('filterTodos', () => {
    it('returns all todos when filter set to "all"', () => {
        const filter = 'all' as const;

        const result = filterTodos(todosFixture, filter);

        expect(result).toHaveLength(todosFixture.length);
        expect(result).toEqual(todosFixture);
    });

    it('returns only active todos when filter set to "active"', () => {
        const result = filterTodos(todosFixture, 'active');

        expect(result).toHaveLength(2);
        expect(result.every((todo) => !todo.completed)).toBe(true);
        expect(result.map((todo) => todo.id)).toEqual(['1', '3']);
    });

    it('returns only completed todos when filter set to "completed"', () => {
        const result = filterTodos(todosFixture, 'completed');

        expect(result).toHaveLength(1);
        expect(result[0]?.id).toBe('2');
        expect(result[0]?.completed).toBe(true);
    });

    it('returns empty array when input is empty', () => {
        const result = filterTodos([], 'all');

        expect(result).toEqual([]);
    });
});