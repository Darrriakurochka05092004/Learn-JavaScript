// 1. Умножение каждого элемента на 2
let numbers = [1, 2, 3, 4, 5];
let doubled = numbers.map(num => num * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

// 2. Длина каждой строки
let fruits = ["apple", "banana", "cherry"];
let lengths = fruits.map(fruit => fruit.length);
console.log(lengths); // [5, 6, 6]

// 3. Массив имен
let people = [{name: "John", age: 25}, {name: "Anna", age: 30}];
let names = people.map(person => person.name);
console.log(names); // ["John", "Anna"]

// 4. Преобразование в Фаренгейты
let celsius = [0, 15, 25, 30, -5];
let fahrenheit = celsius.map(temp => temp * 9/5 + 32);
console.log(fahrenheit); // [32, 59, 77, 86, 23]

// 5. Объекты с квадратами чисел
let nums = [1, 4, 9, 16];
let squares = nums.map(num => ({value: num, square: num * num}));
console.log(squares); // [{value: 1, square: 1}, {value: 4, square: 16}, ...]

// 6. Заглавные буквы в строках
let greetings = ["hello", "world", "javascript"];
let capitalized = greetings.map(word => word.charAt(0).toUpperCase() + word.slice(1));
console.log(capitalized); // ["Hello", "World", "Javascript"]

// 7. Четные числа умножены на 2
let mixedNumbers = [1, 2, 3, 4, 5];
let processed = mixedNumbers.map(num => num % 2 === 0 ? num * 2 : num);
console.log(processed); // [1, 4, 3, 8, 5]

// 8. Преобразование строк в числа
let mixedArray = [1, "2", 3, "4", 5];
let numbersOnly = mixedArray.map(item => Number(item));
console.log(numbersOnly); // [1, 2, 3, 4, 5]

// 9. Добавление скидки к продуктам
let products = [{name: "apple", price: 1.2}, {name: "banana", price: 0.8}];
let discounted = products.map(product => ({
    ...product,
    discountedPrice: product.price * 0.9
}));
console.log(discounted);