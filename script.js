console.log('Hello World');
alert('Hello World');

// Легкий уровень
// 1. Создание и доступ
let student = {
    name: "Анна",
    age: 16,
    grade: 10
};
console.log(`Студент ${student.name} учится в ${student.grade} классе и ему ${student.age} лет.`);

// 2. Изменение свойств
student.grade += 1;
student.hobby = "Рисование";
console.log(student);

// 3. Перебор свойств
let car = {
    brand: "Toyota",
    model: "Camry",
    year: 2020
};
for (let key in car) {
    console.log(`${key}: ${car[key]}`);
}

// 4. Проверка свойства (if...in)
let settings = {
    theme: 'dark',
    volume: 80
};
if ('theme' in settings) {
    console.log(settings.theme);
} else {
    console.log('Свойство не найдено');
}

// 5. Поиск в массиве объектов
const movies = [
    {title: 'Inception', director: 'Christopher Nolan', year: 2010},
    {title: 'The Matrix', director: 'Lana Wachowski', year: 1999},
    {title: 'Interstellar', director: 'Christopher Nolan', year: 2014}
];

for (let i = 0; i < movies.length; i++) {
    if (movies[i].year < 2005) {
        console.log(movies[i].title);
    }
}

// 6. Подсчет элементов по условию
let nolanCount = 0;
for (let i = 0; i < movies.length; i++) {
    if (movies[i].director === 'Christopher Nolan') {
        nolanCount++;
    }
}
console.log(`Фильмов, снятых Кристофером Ноланом: ${nolanCount}`);

//  Средний уровень
// 1. Сумма товаров в корзине
let cart = [
    {name: 'Книга', price: 15, quantity: 2},
    {name: 'Кофе', price: 25, quantity: 1},
    {name: 'Фонарик', price: 10, quantity: 3}
];

let totalCost = 0;
for (let item of cart) {
    totalCost += item.price * item.quantity;
}
console.log("Общая стоимость корзины:", totalCost);

// 2. Поиск объекта по свойству
let users = [
    {id: 1, name: 'Alice', isOnline: true},
    {id: 2, name: 'Bob', isOnline: false},
    {id: 3, name: 'Charlie', isOnline: true}
];

for (let user of users) {
    if (user.isOnline) {
        console.log(`Первый онлайн пользователь: ${user.name}`);
        break;
    }
}

// 3. Группировка по условию
let animals = [
    {name: 'Кот', type: 'домашнее'},
    {name: 'Медведь', type: 'дикое'},
    {name: 'Собака', type: 'домашнее'},
    {name: 'Лиса', type: 'дикое'}
];

let domestic = [];
let wild = [];

for (let animal of animals) {
    if (animal.type === 'домашнее') {
        domestic.push(animal);
    } else {
        wild.push(animal);
    }
}

console.log("Домашние животные:", domestic);
console.log("Дикие животные:", wild);

// 4. Поиск минимального значения
let players = [
    {name: 'Анна', score: 85},
    {name: 'Борис', score: 95},
    {name: 'Вика', score: 76}
];

let minScorePlayer = players[0];
for (let player of players) {
    if (player.score < minScorePlayer.score) {
        minScorePlayer = player;
    }
}
console.log(`Игрок с наименьшим счетом: ${minScorePlayer.name}, Счет: ${minScorePlayer.score}`);

// 5. Объединение двух массивов объектов
let newProducts = [
    {id: 4, name: 'Чашка'},
    {id: 5, name: 'Блюдце'}
];

let oldProducts = [
    {id: 1, name: 'Ложка'},
    {id: 2, name: 'Вилка'}
];

let allProducts = [...oldProducts, ...newProducts];
console.log("Все товары:", allProducts);