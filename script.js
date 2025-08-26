console.log('Hello World');
alert('Hello World');

// 1. Вывод чисел от 1 до N
let n = parseInt(prompt("Введите число N:"));
for (let i = 1; i <= n; i++) {
    console.log(i);
}

// 2. Сумма чисел от 1 до N
let sum = 0;
for (let i = 1; i <= n; i++) {
    sum += i;
}
console.log("Сумма:", sum);

// 3. Четные числа
for (let i = 0; i <= 100; i += 2) {
    console.log(i);
}

// 4. До первого четного числа
let number;
do {
    number = parseInt(prompt("Введите число:"));
} while (number % 2 !== 0);

// 5. Среднее арифметическое
sum = 0;
let count = 0;
let input;
while (true) {
    input = prompt("Введите число или 'стоп' для завершения:");
    if (input.toLowerCase() === "стоп") break;
    let num = parseInt(input);
    if (!isNaN(num)) {
        sum += num;
        count++;
    }
}
if (count > 0) {
    let average = sum / count;
    console.log("Среднее арифметическое:", average);
} else {
    console.log("Не введено ни одного числа.");
}

// 6. Максимальное число
let max = -Infinity;
let hasNumber = false;
while (true) {
    input = prompt("Введите число или 'стоп' для завершения:");
    if (input.toLowerCase() === "стоп") break;
    let num = parseInt(input);
    if (!isNaN(num)) {
        max = Math.max(max, num);
        hasNumber = true;
    }
}
if (hasNumber) {
    console.log("Максимальное число:", max);
} else {
    console.log("Не введено ни одного числа.");
}

// 7. Перевернутая строка
let str = prompt("Введите строку:");
let reversedStr = "";
for (let i = str.length - 1; i >= 0; i--) {
    reversedStr += str[i];
}
console.log(reversedStr);

// 8. Подсчет гласных
let vowels = "aeiouAEIOU";
count = 0;
for (let char of str) {
    if (vowels.includes(char)) {
        count++;
    }
}
console.log("Количество гласных:", count);

// 9. Замена символов
let newStr = "";
for (let char of str) {
    newStr += char.toLowerCase() === 'a' ? '!' : char;
}
console.log(newStr);
