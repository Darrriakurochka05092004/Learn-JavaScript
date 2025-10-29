console.log('Hello World');
alert('Hello World');

// Уровень: Легкий

// 1. Простой калькулятор
// Функция calculate принимает два числа и операцию (callback), возвращает результат этой операции.
function calculate(a, b, operation) {
    return operation(a, b);
}

// Пример операций
function add(x, y) {
    return x + y;
}

function subtract(x, y) {
    return x - y;
}

console.log(calculate(5, 3, add));      // 8
console.log(calculate(5, 3, subtract)); // 2

// 2. Массив в квадрате
// Функция squareArray берет массив и callback, применяет callback к каждому элементу.
function squareArray(arr, callback) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(callback(arr[i]));
    }
    return result;
}

function square(num) {
    return num * num;
}

console.log(squareArray([1, 2, 3, 4], square)); // [1, 4, 9, 16]

// 3. Фильтр четных чисел
// Функция filterArray возвращает новый массив с элементами, прошедшими проверку callback.
function filterArray(arr, callback) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i])) {
            result.push(arr[i]);
        }
    }
    return result;
}

function isEven(num) {
    return num % 2 === 0;
}

console.log(filterArray([1, 2, 3, 4, 5, 6], isEven)); // [2, 4, 6]

// 4. Форматирование текста
// Функция formatText применяет formatter (callback) к строке text.
function formatText(text, formatter) {
    return formatter(text);
}

function toUpperCase(str) {
    return str.toUpperCase();
}

function toLowerCase(str) {
    return str.toLowerCase();
}

console.log(formatText("Hello World", toUpperCase)); // "HELLO WORLD"
console.log(formatText("Hello World", toLowerCase)); // "hello world"

// Уровень: Средний

// 1. Собственный forEach
// Функция myForEach применяет callback к каждому элементу массива, передавая ему элемент, индекс и сам массив.
function myForEach(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
        callback(arr[i], i, arr);
    }
}

myForEach([1, 2, 3], (element, index, array) => {
    console.log(`Element: ${element}, Index: ${index}, Array: ${array}`);
});
