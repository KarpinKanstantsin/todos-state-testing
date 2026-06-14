import { readJson, writeJson } from "./localStorage";

describe('localStorage helpers', () => {
    beforeEach(() => {
        localStorage.clear();
    })

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('writes and reads JSON value', () => {
        const key = 'todos:jotai';
        const value = [{
            id: '1',
            title: 'Test',
        }];

        writeJson(key, value);
        const result = readJson(key, []);

        expect(result).toEqual(value);
    });

    it ('returns fallback when key is missing', () => {
        const fallback = { items: [] as string[] };

        const result = readJson('missing-key', fallback);

        expect(result).toEqual(fallback);
    });

    it('returns fallback when JSON is corrupted', () => {
        const key = 'broken';
        const fallback: string[] = [];

        jest.spyOn(Storage.prototype, 'getItem').mockReturnValue('{not-json}');

        const result = readJson(key, fallback);

        expect(result).toEqual(fallback);
    })
})