 import { describe, test, expect } from 'bun:test';
 import { isEqualDeep } from './is-equal-deep.js';

 describe('Тесты isEqualDeep', () => {
    test('должна вернуть true для одинаковых чисел', () => {
        expect(isEqualDeep(1, 1)).toBe(true);
    });

    test('должна вернуть false для разных типов', () => {
        expect(isEqualDeep(1, '1')).toBe(false);
    });

    test('должна вернуть true для двух null', () => {
        expect(isEqualDeep(null, null)).toBe(true);
    });

    test('должна вернуть false для null и undefined', () => {
        expect(isEqualDeep(null, undefined)).toBe(false);
    });

    test('должна вернуть true для одинаковых плоских объектов', () => {
        expect(isEqualDeep({ a: 1, b: 2}, { a: 1, b: 2})).toBe(true);
    });

    test('должна вернуть false для объектов с разными значениями', () => {
        expect(isEqualDeep({ a: 1 }, { a: 2 })).toBe(false);
    });

    test('должна вернуть false для объектов с разным количеством ключей', () => {
        expect(isEqualDeep({ a: 1 }, { a: 1, b: 2 })).toBe(false);
    });

    test('должна вернуть true для глубоко вложенных одинаковых структур', () => {
        expect(isEqualDeep({ a: { b: [1, 2] } }, { a: { b: [1, 2] } })).toBe(true);
    });

    test('должна вернуть false для глубоко вложенных разных структур', () => {
        expect(isEqualDeep({ a: { b: [1, 2] } }, { a: { b: [1, 3] } })).toBe(false);
    });

    test('должна вернуть true для одинаковых массивов', () => {
        expect(isEqualDeep([1, 2, 3], [1, 2, 3])).toBe(true);
    });

    test('должна вернуть false для массивов разной длины', () => {
        expect(isEqualDeep([1, 2], [1, 2, 3])).toBe(false);
    });

    test('должна вернуть false для массива и объекта', () => {
        expect(isEqualDeep([], {})).toBe(false);
    });

    test('должна вернуть false для { x: undefined } и {} (проверка что свойство существует)', () => {
        expect(isEqualDeep({ x: undefined }, {})).toBe(false);      
    });

    test('должна вернуть true для { x: undefined } и { x: undefined }', () => {
        expect(isEqualDeep({ x: undefined }, { x: undefined })).toBe(true);
    });
 });