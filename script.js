console.log('Hello World');
alert('Hello World');

// Задание 1: Написание чистой функции
// Функция addToCart принимает массив cart и новый товар item.
// Она возвращает новый массив, содержащий все элементы cart и новый item.
// Исходный массив cart не изменяется, что делает функцию "чистой".
function addToCart(cart, item) {
    return [...cart, item];
}

const cart = ['apple', 'banana'];
const newCart = addToCart(cart, 'orange');
console.log(newCart); // ['apple', 'banana', 'orange']
console.log(cart);    // ['apple', 'banana']

// Задание 2: Проблема поверхностного копирования
// JSON.parse и JSON.stringify используются для создания глубокой копии объекта originalUser.
// Это позволяет изменять userClone без влияния на исходный объект originalUser.
const originalUser = {
    name: 'Alice',
    profile: {
        settings: {
            theme: 'dark',
            notifications: true
        }
    }
};

const userClone = JSON.parse(JSON.stringify(originalUser));
userClone.profile.settings.theme = 'light';

console.log(originalUser.profile.settings.theme); // 'dark'

// Задание 3: Возврат по ссылке
// Проблема: Возвращая ссылку на массив logs, мы можем случайно изменить оригинальный массив.
// Решение: Возвращаем копию массива logs, чтобы избежать этой проблемы.
function getLogger() {
    const logs = [1];
    return {
        addLog(message) {
            logs.push(message);
        },
        getLogs() {
            return [...logs]; // Возвращается копия массива
        }
    };
}

const logger = getLogger();
logger.addLog('Session started');
const logsReference = logger.getLogs();
logsReference.push('User logged in');
console.log(logger.getLogs()); // [1, 'Session started']

// Ответ на вопрос: изначально, если бы мы возвращали ссылку, массив logs был бы изменен извне.
// Это создает потенциальную проблему, так как внутреннее состояние logger может быть нарушено.
// Исправленный метод getLogs возвращает копию массива, предотвращая эту проблему.

// Задание 4: Чистая функция, изменяющая вложенный объект
// Функция enableDarkTheme принимает объект user и возвращает новую копию,
// где свойство user.profile.settings.theme установлено в 'dark'.
// Исходный объект anotherUser остается неизменным.
function enableDarkTheme(user) {
    return {
        ...user,
        profile: {
            ...user.profile,
            settings: {
                ...user.profile.settings,
                theme: 'dark'
            }
        }
    };
}

const anotherUser = {
    name: 'Alice',
    profile: {
        settings: {
            theme: 'light'
        }
    }
};

const updatedUser = enableDarkTheme(anotherUser);
console.log(updatedUser.profile.settings.theme); // 'dark'
console.log(anotherUser.profile.settings.theme); // 'light'

// Объяснение: Функция использует оператор распространения (spread) для создания вложенной копии
// объекта, что позволяет изменить только нужное свойство, оставив исходный объект без изменений.
