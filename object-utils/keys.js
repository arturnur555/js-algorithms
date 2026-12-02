import { push } from '../array-utils/push.js';
/**
 * Возвращает массив собственных ключей объекта.
 * ИММУТАБЕЛЬНАЯ — объект не меняется.
 * Использует hasOwnProperty для фильтрации унаследованных свойств.
 * @param {Object} obj — объект
 * @returns {Array<string>} — массив ключей
 * @throws {TypeError} — если obj не объект или null
 * @example
 *   keys({ a: 1, b: 2 }); // ['a', 'b']
 *   keys({});             // []
 */
export function keys(obj) {
    if (obj === null || typeof obj !== 'object') {
        throw new TypeError('obj должен быть объектом');
    }

    const result = [];

    for (const key in obj) {
        console.log('key:', key, 'typeof:', typeof key);
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            push(result, key);
        }
    }
    return result;
}