// 1. Сумма всех чисел
let numbers = [1, 2, 3, 4, 5];
let sum = numbers.reduce((acc, num) => acc + num, 0);
console.log(sum); // 15

// 2. Произведение всех чисел
let product = numbers.reduce((acc, num) => acc * num, 1);
console.log(product); // 120

// 3. Объединение всех строк
let chars = ["a", "b", "c", "d"];
let combined = chars.reduce((acc, char) => acc + char, "");
console.log(combined); // "abcd"

// 4. Группировка по четности
let nums = [1, 2, 3, 4, 5, 6];
let grouped = nums.reduce((acc, num) => {
    if (num % 2 === 0) {
        acc.even.push(num);
    } else {
        acc.odd.push(num);
    }
    return acc;
}, {even: [], odd: []});
console.log(grouped); // {even: [2, 4, 6], odd: [1, 3, 5]}

// 5. Удаление дубликатов
let duplicates = [1, 2, 2, 3, 4, 4, 5];
let noDuplicates = duplicates.reduce((acc, num) => {
    if (!acc.includes(num)) {
        acc.push(num);
    }
    return acc;
}, []);
console.log(noDuplicates); // [1, 2, 3, 4, 5]

// 6. "Разглаживание" массива массивов
let nestedArrays = [[1, 2], [3, 4], [5, 6]];
let flattened = nestedArrays.reduce((acc, arr) => acc.concat(arr), []);
console.log(flattened); // [1, 2, 3, 4, 5, 6]