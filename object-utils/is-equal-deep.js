 import { len } from '../array-utils/len.js';
 import { keys } from './keys.js';

 /**
 * Глубокое структурное сравнение двух значений.
 * ИММУТАБЕЛЬНАЯ — аргументы не меняются.
 * @param {*} a — первое значение
 * @param {*} b — второе значение
 * @returns {boolean} — true, если структуры идентичны
 * @example
 *   isEqualDeep(1, 1);               // true
 *   isEqualDeep({ a: 1 }, { a: 1 }); // true
 */
export function isEqualDeep(a, b) {
    if (a === b) {
        return true;
    }
    if (typeof a !== typeof b) {
        return false;
    }
    if (a === null || b === null) {
        return false;
    }
    if (typeof a !== 'object') {
        return false;
    }

    const aIsArray = Array.isArray(a);
    if (aIsArray !== Array.isArray(b)) {
        return false;
    }

    if (aIsArray) {
        const n = len(a);
        if (n!== len(b)) {
            return false;
        }
        for (let i = 0; i < n; i++) {
            if (!isEqualDeep(a[i], b[i])) {
                return false;
            }
        }
        return true;
    }
    const aKeys = keys(a);
    const n = len(aKeys);
    if (n !== len(keys(b))) {
        return false;
    }
    for (let i = 0; i < n; i++) {
        const key = aKeys[i];
        if (!Object.prototype.hasOwnProperty.call(b, key)) {
            return false;
        }
        if (!isEqualDeep(a[key], b[key])) {
            return false;
        }
    }
    return true;
}