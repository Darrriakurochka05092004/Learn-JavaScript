console.log('Hello World');
alert('Hello World');

// Уровень: Легкий

// 1. Приветствие
function greet(name) {
    return `Привет, ${name}!`;
}
console.log(greet("Анна"));

// 2. Сумма двух чисел
function sum(a, b) {
    return a + b;
}
console.log(sum(2, 3));

// 3. Проверка на четность
function isEven(num) {
    return num % 2 === 0;
}
console.log(isEven(4));
console.log(isEven(5));

// 4. Случайное число
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(getRandomNumber(1, 10));

// 5. Форматирование строки
function formatName(firstName, lastName) {
    return `${lastName}, ${firstName}`;
}
console.log(formatName("Иван", "Иванов"));

// 6. Поиск индекса элемента
function findIndex(arr, value) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === value) {
            return i;
        }
    }
    return -1;
}
console.log(findIndex([1, 2, 3, 4], 3));
console.log(findIndex([1, 2, 3, 4], 5));

// Уровень: Средний

// 1. Поиск в массиве
function findInArray(arr, value) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === value) {
            return true;
        }
    }
    return false;
}
console.log(findInArray([1, 2, 3, 4], 3));
console.log(findInArray([1, 2, 3, 4], 5));

// 2. Калькулятор итоговой суммы
function calculateTotal(cart) {
    let total = 0;
    for (let item of cart) {
        total += item.price * item.quantity;
    }
    return total;
}
console.log(calculateTotal([{price: 15, quantity: 2}, {price: 25, quantity: 1}, {price: 10, quantity: 3}]));

// 3. Поиск самого длинного слова
function findLongestWord(words) {
    let maxLength = 0;
    for (let word of words) {
        if (word.length > maxLength) {
            maxLength = word.length;
        }
    }
    return maxLength;
}
console.log(findLongestWord(["apple", "banana", "cherry", "date"]));

// 4. Сумма всех чисел
function sumAll(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
console.log(sumAll(1, 2, 3, 4, 5));

// 5. Валидатор пароля
function validatePassword(password) {
    return password.length > 6 && /\d/.test(password);
}
console.log(validatePassword("abc123"));
console.log(validatePassword("abcdef"));

// 6. Разворот строки
function reverseString(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}
console.log(reverseString("hello"));

// 7. Уникальные значения массива
function getUniqueValues(arr) {
    return arr.filter((value, index, self) => self.indexOf(value) === index);
}
console.log(getUniqueValues([1, 2, 2, 3, 4, 4, 5]));

// 8. Трансформация массива в объект
function arrayToObject(arr) {
    let obj = {};
    for (let [key, value] of arr) {
        obj[key] = value;
    }
    return obj;
}
console.log(arrayToObject([["name", "John"], ["age", 30]]));

// 9. Фильтрация по нескольким условиям
function filterUsers(users, filters) {
    return users.filter(user => {
        for (let key in filters) {
            if (user[key] !== filters[key]) {
                return false;
            }
        }
        return true;
    });
}
let users = [
    {name: 'Ivan', age: 31, city: 'Saratov'},
    {name: 'Oleg', age: 30, city: 'Omsk'},
    {name: 'Anastasiya', age: 30, city: 'Moscow'}
];
console.log(filterUsers(users, {age: 30, city: 'Moscow'}));

// 10. Разница между двумя массивами
function arrayDiff(arr1, arr2) {
    return arr1.filter(x => !arr2.includes(x));
}
console.log(arrayDiff([1, 2, 3, 4], [2, 4]));
