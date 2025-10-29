// 1. Четные числа
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evens = numbers.filter(num => num % 2 === 0);
console.log(evens); // [2, 4, 6, 8, 10]

// 2. Строки длиннее 5 символов
let strings = ["apple", "banana", "cherry", "date"];
let longStrings = strings.filter(str => str.length > 5);
console.log(longStrings); // ["banana", "cherry"]

// 3. Совершеннолетние
let people = [{name: "John", age: 25}, {name: "Anna", age: 17}, {name: "Mike", age: 30}];
let adults = people.filter(person => person.age >= 18);
console.log(adults); // [{name: "John", age: 25}, {name: "Mike", age: 30}]

// 4. Положительные числа
let nums = [-1, 2, -3, 4, -5, 6];
let positives = nums.filter(num => num > 0);
console.log(positives); // [2, 4, 6]

// 5. Строки, начинающиеся на "a"
let words = ["apple", "banana", "avocado", "cherry", "apricot"];
let aWords = words.filter(word => word.startsWith('a'));
console.log(aWords); // ["apple", "avocado", "apricot"]

// 6. Товары дороже 10
let items = [{name: "book", price: 15}, {name: "pen", price: 5}];
let expensiveItems = items.filter(item => item.price > 10);
console.log(expensiveItems); // [{name: "book", price: 15}]

// 7. Даты в будущем
let dates = ["2023-08-01", "2024-01-01", "2022-12-31"];
let futureDates = dates.filter(date => new Date(date) > new Date());
console.log(futureDates);

// 8. Уникальные значения
let mixedNumbers = [1, 2, 2, 3, 4, 4, 5];
let uniqueNumbers = mixedNumbers.filter((num, index, self) => self.indexOf(num) === index);
console.log(uniqueNumbers); // [1, 2, 3, 4, 5]