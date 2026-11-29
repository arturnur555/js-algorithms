 import { describe, test, expect } from 'bun:test';
 import { entries } from './entries.js';

 describe('Тесты entries', () => {
    test('должна вернуть масссив пар', () => {
        expect(entries({ a: 1, b: 2 })).toEqual([['a', 1], ['b', 2]]);
    });

    test('должна вернуть пустой массив для пустого объекта', () => {
        expect(entries({})).toEqual([]);
    });

    test('каждая пара должна юыть массивом из двух элементов', () => {
        const result = entries({ a: 1, b: 2 });
        const pair = result[0];
        expect(Array.isArray(pair)).toBe(true);
        expect(pair.length).toBe(2);
        expect(pair[0]).toBe('a');
        expect(pair[1]).toBe(1);
    });

    test('должна корректно обрабатывать значения разных типов', () => {
        expect(entries({ n: 1, s: 'str', z: null, arr: [1, 2] }))
        .toEqual([['n', 1], ['s', 'str'], ['z', null], ['arr', [1, 2]]]);
    });

    test('унаследованные свойства не должны попадать в результат', () => {
        Object.prototype.custom = 'унаследованное';
        const result = entries({ a: 1 });
        delete Object.prototype.custom;
        expect(result).toEqual([['a', 1]]);
    });

    test('должна выбросить TypeError если obj равен null', () => {
        expect(() => entries(null)).toThrow(TypeError);
    });

    test('должна выбросить TypeError если obj не объект', () => {
        expect(() => entries(42)).toThrow(TypeError);
        expect(() => entries('hello')).toThrow(TypeError);
        expect(() => entries(true)).toThrow(TypeError);
    });
 });