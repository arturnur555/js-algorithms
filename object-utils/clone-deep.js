 import { len } from '../array-utils/len.js';
 import { push } from '../array-utils/push.js';
 /**
 * Создаёт глубокую копию значения.
 * ИММУТАБЕЛЬНАЯ — исходное значение не меняется.
 * @param {*} value — значение для копирования
 * @returns {*} — глубокая копия
 * @example
 *   cloneDeep(42);                       // 42
 *   cloneDeep({ a: 1 });                 // { a: 1 }
 *   cloneDeep([1, [2, 3]]);              // [1, [2, 3]]
 */export function cloneDeep(value) {
    if (value === null || typeof value !== 'object') {
        return value;
    }
    if (Array.isArray(value)) {
        const arrResult = [];
        const n = len(value);
        for (let i = 0; i < n; i ++) {
            push(arrResult, cloneDeep(value[i]));
        }
        return arrResult;
    }
    const objResult = {};
    for (const key in value) {
        if (Object.prototype.hasOwnProperty.call(value, key)) {
            objResult[key] = cloneDeep(value[key]);
        }
    }
    return objResult;
 }
