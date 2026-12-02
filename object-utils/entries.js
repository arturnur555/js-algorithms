 import { len } from '../array-utils/len.js';
 import { push } from '../array-utils/push.js';
 import { keys } from './keys.js';
 /**
 * Возвращает массив пар [ключ, значение] собственных свойств.
 * ИММУТАБЕЛЬНАЯ — объект не меняется.
 * Использует hasOwnProperty для фильтрации унаследованных свойств.
 * @param {Object} obj — объект
 * @returns {Array<[string, *]>} — массив пар [ключ, значение]
 * @throws {TypeError} — если obj не объект или null
 * @example
 *   entries({ a: 1, b: 2 }); // [['a', 1], ['b', 2]]
 *   entries({});             // []
 */
export function entries(obj) {
    if (obj === null || typeof obj !== 'object') {
        throw new TypeError('obj должен быть объектом') 
    }
    const objKeys = keys(obj);
    const n = len(objKeys);
    const result = [];

    for (let i = 0; i < n; i++) {
        const key = objKeys[i];
        push(result, [key, obj[key]]);
    }
    return result;
    
}