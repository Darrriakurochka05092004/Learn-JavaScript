console.log('Hello World');
alert('Hello World');

// 1. Найти сумму всех элементов массива
let numbers1 = [1, 2, 3, 4, 5];

// Без метода
let sum1 = 0;
for (let i = 0; i < numbers1.length; i++) {
    sum1 += numbers1[i];
}
console.log("Сумма (без метода):", sum1);

// С методом reduce
let sum2 = numbers1.reduce((acc, num) => acc + num, 0);
console.log("Сумма (с методом):", sum2);

// 2. Найти максимальный элемент в массиве
let numbers2 = [3, 7, 2, 9, 5];

// Без метода
let max1 = numbers2[0];
for (let i = 1; i < numbers2.length; i++) {
    if (numbers2[i] > max1) {
        max1 = numbers2[i];
    }
}
console.log("Максимум (без метода):", max1);

// С методом Math.max + spread
let max2 = Math.max(...numbers2);
console.log("Максимум (с методом):", max2);

// 3. Проверить, есть ли элемент в массиве
let fruits1 = ['apple', 'banana', 'orange'];
let search1 = 'banana';

// Без метода
let found1 = false;
for (let fruit of fruits1) {
    if (fruit === search1) {
        found1 = true;
        break;
    }
}
console.log(found1 ? "Найден элемент" : "Элемент не найден");

// С методом includes
console.log(fruits1.includes(search1) ? "Найден элемент" : "Элемент не найден");

// 4. Перевернуть массив
let arr1 = [1, 2, 3, 4, 5];

// Без метода
let reversed1 = [];
for (let i = arr1.length - 1; i >= 0; i--) {
    reversed1.push(arr1[i]);
}
console.log("Перевернутый массив (без метода):", reversed1);

// С методом reverse
let reversed2 = [...arr1].reverse();
console.log("Перевернутый массив (с методом):", reversed2);

// Средний уровень

// 1. Посчитать количество определенного элемента в массиве
let numbers3 = [1, 2, 3, 2, 4, 2, 5];

// Без метода
let count1 = 0;
for (let num of numbers3) {
    if (num === 2) {
        count1++;
    }
}
console.log("Количество двоек (без метода):", count1);

// С методом filter + length
let count2 = numbers3.filter(num => num === 2).length;
console.log("Количество двоек (с методом):", count2);

// 2. Найти среднее значение элементов массива
let arr2 = [10, 20, 30, 40];

// Без метода
let sum3 = 0;
for (let num of arr2) {
    sum3 += num;
}
let average1 = sum3 / arr2.length;
console.log("Среднее значение (без метода):", average1);

// С методом reduce
let sum4 = arr2.reduce((acc, num) => acc + num, 0);
let average2 = sum4 / arr2.length;
console.log("Среднее значение (с методом):", average2);

// 3. Отфильтровать четные числа
let arr3 = [1, 2, 3, 4, 5, 6];

// Без метода
let even1 = [];
for (let num of arr3) {
    if (num % 2 === 0) {
        even1.push(num);
    }
}
console.log("Четные числа (без метода):", even1);

// С методом filter
let even2 = arr3.filter(num => num % 2 === 0);
console.log("Четные числа (с методом):", even2);

// 4. Удвоить каждый элемент массива
let arr4 = [1, 2, 3];

// Без метода
let doubled1 = [];
for (let num of arr4) {
    doubled1.push(num * 2);
}
console.log("Удвоенные элементы (без метода):", doubled1);

// С методом map
let doubled2 = arr4.map(num => num * 2);
console.log("Удвоенные элементы (с методом):", doubled2);

// Сложный уровень

// 1. Объединить два массива без дубликатов

// Без метода
let arr5 = [1, 2, 3];
let arr6 = [2, 3, 4];
let combined1 = [];

for (let i = 0; i < arr5.length; i++) {
    if (!combined1.includes(arr5[i])) {
        combined1.push(arr5[i]);
    }
}

for (let i = 0; i < arr6.length; i++) {
    if (!combined1.includes(arr6[i])) {
        combined1.push(arr6[i]);
    }
}

console.log("Объединение без дубликатов (без метода):", combined1);

// С методом (Set + spread)
let combined2 = [...new Set([...arr5, ...arr6])];
console.log("Объединение без дубликатов (с методом):", combined2);

// 2. Найти все уникальные элементы в массиве

// Без метода
let numbers4 = [1, 2, 2, 3, 4, 4, 5];
let unique1 = [];

for (let i = 0; i < numbers4.length; i++) {
    let isUnique = true;
    for (let j = 0; j < numbers4.length; j++) {
        if (numbers4[i] === numbers4[j] &&i !== j) {
            isUnique = false;
            break;
        }
    }
    if (isUnique) {
        unique1.push(numbers4[i]);
    }
}

console.log("Уникальные элементы (без метода):", unique1);

// С методом (filter + indexOf)
let unique2 = numbers4.filter((num, index, array) => array.indexOf(num) === index && array.lastIndexOf(num) === index);
console.log("Уникальные элементы (с методом):", unique2);

// 3. Сортировка пузырьком (Bubble Sort)
let numbers5 = [5, 3, 8, 1, 2];

for (let i = 0; i < numbers5.length; i++) {
    for (let j = 0; j < numbers5.length - i - 1; j++) {
        if (numbers5[j] > numbers5[j + 1]) {
            // Меняем элементы местами
            let temp = numbers5[j];
            numbers5[j] = numbers5[j + 1];
            numbers5[j + 1] = temp;
        }
    }
}

console.log("Отсортированный массив (пузырьковая сортировка):", numbers5);