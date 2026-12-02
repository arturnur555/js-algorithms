 import { push } from '../array-utils/push.js';
 /**
 * Возвращает массив собственных значений объекта.
 * ИММУТАБЕЛЬНАЯ — объект не меняется.
 * Использует hasOwnProperty для фильтрации унаследованных свойств.
 * @param {Object} obj — объект
 * @returns {Array<*>} — массив значений
 * @throws {TypeError} — если obj не объект или null
 * @example
 *   values({ a: 1, b: 2 }); // [1, 2]
 *   values({});             // []
 */
export function values(obj) {
    if (obj === null || typeof obj !== 'object') {
        throw new TypeError('obj должен быть объектом');
    }
    const result = [];

    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            push(result, obj [key]);
        }
    }
    return result;
}