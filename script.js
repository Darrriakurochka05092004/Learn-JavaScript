console.log('Hello World');
alert('Hello World');

// Уровень: Легкий

// 1. Object.keys
// Используем Object.keys() для получения массива ключей объекта car
let car = { brand: 'Toyota', model: 'Camry', year: 2021 };
let carKeys = Object.keys(car);
console.log(carKeys); // ['brand', 'model', 'year']

// 2. Object.values
// Используем Object.values() для получения массива значений объекта fruitPrices
// Затем вычисляем общую сумму этих значений
let fruitPrices = { apple: 50, banana: 30, orange: 70 };
let prices = Object.values(fruitPrices);
let totalSum = prices.reduce((sum, price) => sum + price, 0);
console.log(totalSum); // 150

// 3. Object.entries
// Используем Object.entries() для преобразования объекта book в массив пар [ключ, значение]
let book = { title: 'JavaScript Basics', author: 'Jane Doe', pages: 200 };
let bookEntries = Object.entries(book);
console.log(bookEntries);
// [['title', 'JavaScript Basics'], ['author', 'Jane Doe'], ['pages', 200]]

// 4. Подсчет количества свойств
// Функция countProperties возвращает количество свойств в объекте, используя Object.keys()
function countProperties(obj) {
    return Object.keys(obj).length;
}
console.log(countProperties(car)); // 3

// 5. Поиск максимального значения
// Используем Object.values() и Math.max() для нахождения максимального значения в объекте scores
let scores = { Alex: 100, Bob: 75, Charlie: 95 };
let maxScore = Math.max(...Object.values(scores));
console.log(maxScore); // 100

// Уровень: Средний

// 1. Сумма числовых свойств
// Функция sumNumericalValues находит и возвращает сумму всех числовых значений в объекте
function sumNumericalValues(obj) {
    return Object.values(obj).reduce((sum, value) => {
        return typeof value === 'number' ? sum + value : sum;
    }, 0);
}
console.log(sumNumericalValues(scores)); // 270

// 2. Преобразование объекта в query string
// Функция toQueryString преобразует объект в строку параметров URL
function toQueryString(obj) {
    return Object.entries(obj)
        .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
        .join('&');
}
console.log(toQueryString({ name: 'John', age: 30 })); // "name=John&age=30"

// 3. Сравнение двух объектов
// Функция areObjectsEqual возвращает true, если оба объекта имеют одинаковые свойства и значения
function areObjectsEqual(obj1, obj2) {
    let keys1 = Object.keys(obj1);
    let keys2 = Object.keys(obj2);

    if (keys1.length !== keys2.length) {
        return false;
    }

    for (let key of keys1) {
        if (obj1[key] !== obj2[key]) {
            return false;
        }
    }

    return true;
}

console.log(areObjectsEqual({ a: 1, b: 2 }, { a: 1, b: 2 })); // true
console.log(areObjectsEqual({ a: 1, b: 2 }, { a: 1, b: 3 })); // false
