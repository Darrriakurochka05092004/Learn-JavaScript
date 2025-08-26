console.log('Hello World');
alert('Hello World');

// 1. Проверка возраста
let age = prompt("Введите ваш возраст");
alert(age < 18 ? "Доступ запрещен" : "Доступ разрешен");

// 2. Чётное или нечётное
let number = prompt("Введите число");
console.log(number % 2 === 0 ? "Чётное" : "Нечётное");

// 3. Калькулятор
let num1 = parseFloat(prompt("Введите первое число"));
let num2 = parseFloat(prompt("Введите второе число"));
let operator = prompt("Введите оператор (+, -, *, /)");
let result;
switch (operator) {
    case '+':
        result = num1 + num2;
        break;
    case '-':
        result = num1 - num2;
        break;
    case '*':
        result = num1 * num2;
        break;
    case '/':
        result = num1 / num2;
        break;
    default:
        alert("Некорректный оператор");
        break;
}
if (result !== undefined) {
    alert(`${num1} ${operator} ${num2} = ${result}`);
}

// 4. Проверка длины строки
let inputString = prompt("Введите строку");
if (inputString.length > 10) {
    console.log(inputString.slice(0, 5) + '*'.repeat(inputString.length - 5));
} else {
    console.log(inputString.toUpperCase());
}

// 5. Определение времени суток
let currentHour = parseInt(prompt("Введите текущий час (0-23)"));
if (currentHour >= 0 && currentHour <= 5) {
    console.log("Ночь");
} else if (currentHour >= 6 && currentHour <= 11) {
    console.log("Утро");
} else if (currentHour >= 12 && currentHour <= 17) {
    console.log("День");
} else if (currentHour >= 18 && currentHour <= 23) {
    console.log("Вечер");
} else {
    console.log("Некорректный час");
}

// 6. Проверка e-mail
let email = prompt("Введите e-mail");
alert(email.includes('@') && email.includes('.') ? "Верный формат" : "Ошибка!");

// 7. Палиндром (базовый)
let word = prompt("Введите слово");
let isPalindrome = word === word.split('').reverse().join('');
console.log(isPalindrome);
