 import { describe, test, expect } from 'bun:test';
 import { values } from './values.js';

 describe('Тесты values', () => {
    test('должна вернуть массив значений', () => {
        expect(values({ a: 1, b: 2, c: 3 })).toEqual([1, 2, 3]);
    });

    test('должна вернуть пустой массив для пустого объекта', () => {
        expect(values({})).toEqual([]);
    });

    test('должна вернуть значения разных типов', () => {
        expect(values({ name: 'Анна', age: 25, active: true })).toEqual(['Анна', 25, true]);
    });

    test('должна корректно обрабатывать null и undefined среди значений', () => {
        expect(values({ a: null, b: undefined})).toEqual([null, undefined]);
    });

    test('унаследованные свойства не должны попадать в результат', () => {
        Object.prototype.custom = 'унаследованное';
        const result = values({ a: 1 });
        delete Object.prototype.custom;
        expect(result).toEqual([1]);
    });

    test('должна выбросить TypeError если obj равен null', () => {
        expect(() => values(null)).toThrow(TypeError);
    });

    test('должна выбросить TypeError если obj не объект', () => {
        expect(() => values(42)).toThrow(TypeError);
        expect(() => values('hello')).toThrow(TypeError);
        expect(() => values(true)).toThrow(TypeError);
    });
});