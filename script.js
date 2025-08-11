console.log('Hello World');
alert('Hello World');

// 1. Базовые преобразования
let str1 = " JavaScript is AWESOME ";
let result1 = str1.trim().toUpperCase();
console.log(result1);

// 2. Извлечение подстрок
let dateStr = "2024-07-30";
let year = dateStr.slice(0, 4);
let month = dateStr.slice(5, 7);
let day = dateStr.slice(8, 10);
console.log("Год:", year);
console.log("Месяц:", month);
console.log("День:", day);

// 3. Поиск и замена
let str3 = "    Я люблю JavaScript!. Я люблю это дело   ";
let result3 = str3.trim().replace(/JavaScript/g, "программирование").replace(/люблю/g, "обожаю");
console.log(result3);

// 4. Работа с разделителями
let fruits = "яблоки,груши,виноград";
let result4 = fruits.toUpperCase().split(',').join(' | ');
console.log(result4);

// 5. Проверка содержимого
let email = "example@mail.com";
console.log("Содержит @:", email.includes("@"));
console.log("Заканчивается на .com:", email.endsWith(".com"));

// 6. Маскирование данных
let cardNumber = "1234567812345678";
let maskedCard = cardNumber.slice(0, 4) + " ** ** " + cardNumber.slice(-4);
console.log(maskedCard);

// 7. Анализ строки
let str7 = "Hello World!";
console.log("Длина строки:", str7.length);
console.log("Первый символ:", str7.charAt(0));
console.log("Последний символ:", str7.charAt(str7.length - 1));
console.log("Символ посередине:", str7.charAt(Math.floor(str7.length / 2)));
