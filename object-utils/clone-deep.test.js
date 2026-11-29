 import { describe, test, expect } from 'bun:test';
 import { cloneDeep } from './clone-deep.js';

 describe('Тесты cloneDeep', () => {
    test('должна вернуть тот же примитив', () => {
        expect(cloneDeep(42)).toBe(42);
        expect(cloneDeep('hello')).toBe('hello');
        expect(cloneDeep(true)).toBe(true);
    });

    test('должна вернуть null для null', () => {
        expect(cloneDeep(null)).toBeNull();
    });

    test('должна вернуть undefined для undefined', () => {
        expect(cloneDeep(undefined)).toBeUndefined();
    });

    test('должна вернуть новый массив (не ссылку', () => {
        const arr = [1, 2];
        const copy = cloneDeep(arr);
        expect(copy).toEqual([1, 2]);
        expect(copy).not.toBe(arr);
    });

    test('должна создать копию плоского объекта', () => {
        const original = { a: 1, b: 2 };
        const copy = cloneDeep(original);
        expect(copy).toEqual({ a: 1, b: 2 });
        expect(copy).not.toBe(original);
    });

    test('должна создать глубокую копию вложенного объекта', () => {
        const original = { a: { b: { c: 1 } } };
        const copy = cloneDeep(original);
        copy.a.b.c = 999;
        expect(original.a.b.c).toBe(1);
    });

    test('должна создать копию массива', () => {
        const original = [1, 2, 3];
        const copy = cloneDeep(original);
        expect(copy).toEqual([1, 2, 3]);
        expect(copy).not.toBe(original);
        copy[0] = 999;
        expect(original[0]).toBe(1);
    });

    test('должна создать копию вложенного массива (три уровня', () => {
        const original = [1, [2, [3]]];
        const copy = cloneDeep(original);
        expect(copy).toEqual([1, [2, [3]]]);
        expect(copy).not.toBe(original);
        copy[1][1][0] = 999;
        expect(original[1][1][0]).toBe(3);
    });

    test('должна создать копию смешанной структуры', () => {
        const original = {
            name: 'Анна',
            scores: [5, 4, 5],
            address: { city: 'Москва' },
        };
        const copy = cloneDeep(original);
        expect(copy).toEqual(original);
        expect(copy).not.toBe(original);
        expect(copy.scores).not.toBe(original.scores);
        expect(copy.address).not.toBe(original.address);

        copy.name = 'Борис';
        copy.scores[0] = 3;
        copy.address.city = 'Питер';

        expect(original.name).toBe('Анна');
        expect(original.scores[0]).toBe(5);
        expect(original.address.city).toBe('Москва');
    });

    test('должна корректно обрабатывать null и undefined среди значений', () => {
        const original = { a: null, b: undefined };
        const copy = cloneDeep(original);
        expect(copy.a).toBeNull();
        expect(copy.b).toBeUndefined();
    });
 });