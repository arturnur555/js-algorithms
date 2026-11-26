/**
 * Возвращает количество элементов в массиве.
 * Считает циклом (не использует .length).
 * НЕ мутирует исходный массив.
 * @param {Array} arr — массив элементов
 * @returns {number} — количество элементов
 * @throws {TypeError} — если arr не массив
 */
export function len(arr) {
    if (!Array.isArray(arr)) {
        throw new TypeError('arr должен быть массивом');
    }

    let count = 0;
    for (const i in arr) {
        if (Object.prototype.hasOwnProperty.call(arr, i)) {
            count++;
        }
    }
    return count;
}