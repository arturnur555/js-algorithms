import { describe, test, expect } from 'bun:test';
import { keys } from './keys.js';

describe('Тесты keys', () => {
    test('должна вернуть массив ключей', () => {
        expect(keys({ a: 1, b: 2, c: 3})).toEqual(['a', 'b', 'c']);
    });

    test('должна вернуть пустой массив для пустого объекта', () => {
        expect(keys({})).toEqual([]);
    });

    test('должна вернуть ключи для объекта с одним свойством', () => {
        expect(keys({ x: 10 })).toEqual(['x']);
    });

    test('унаследованные свойства не должны попадать в результат', () => {
        Object.prototype.custom = 'унаследованное';
        const result = keys({ a: 1 });
        delete Object.prototype.custom;
        expect(result).toEqual(['a']);
    });

    test('должна выбросить TypeError если obj равен null', () => {
        expect(() => keys(null)).toThrow(TypeError);
    });

    test('должна выбросить TypeError если obj не объект', () => {
        expect(() => keys(42)).toThrow(TypeError);
        expect(() => keys('hello')).toThrow(TypeError);
        expect(() => keys(true)).toThrow(TypeError);
    });
});