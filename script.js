console.log('Hello World');
alert('Hello World');

// Запрашиваем у пользователя два числа
let firstNumber = prompt('Введите первое число');
let secondNumber = prompt('Введите второе число');

// Преобразуем строки в числа
firstNumber = parseFloat(firstNumber);
secondNumber = parseFloat(secondNumber);

// Вычисляем сумму, разность, произведение и частное
let sum = firstNumber + secondNumber;
let difference = firstNumber - secondNumber;
let product = firstNumber * secondNumber;
let quotient = firstNumber / secondNumber;

// Выводим результаты в консоль
console.log('Сумма:', sum);
console.log('Разность:', difference);
console.log('Произведение:', product);
console.log('Частное:', quotient);

// Или выводим результаты с помощью alert
alert('Сумма: ' + sum);
alert('Разность: ' + difference);
alert('Произведение: ' + product);
alert('Частное: ' + quotient);
