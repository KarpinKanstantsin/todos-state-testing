import { createTodo } from "./createTodo";

describe('createTodo', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('trims title and sets defaut fields', () => {
        const fixedDate = 1_700_000_000_000;
        jest.spyOn(Date, 'now').mockReturnValue(fixedDate);

        const result = createTodo({
            id: '1',
            title: '  Create task  ',
        })

        expect(result).toEqual({
            id: '1',
            title: 'Create task',
            completed: false,
            createdAt: fixedDate,
        });
    });

    it('returns null for empty or whitespace-only title', () => {
        expect(createTodo({ title: '' })).toBeNull();
        expect(createTodo({ title: '   ' })).toBeNull();
    });

    it('generates is via crypto.randomUUID when id is omitted', () => {
        const uuidSpy = jest.spyOn(crypto, 'randomUUID').mockReturnValue('1-2-3-4-5');

        const result = createTodo({ title: 'New task' });

        expect(uuidSpy).toHaveBeenCalledTimes(1);
        expect(result?.id).toBe('1-2-3-4-5');
        expect(result?.title).toBe('New task');
        expect(result?.completed).toBe(false);
    });
});