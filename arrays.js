'use strict';

// Вправа 1. Видалення елемента з масиву

function removeElement(array, item) {
  const index = array.indexOf(item);
  // якщо елемента немає, indexOf поверне -1, тоді нічого не робимо
  if (index !== -1) {
    array.splice(index, 1);
  }
}

// Перевірка
const array1 = [1, 2, 3, 4, 5, 6, 7];
removeElement(array1, 5);
console.log(array1); // [1, 2, 3, 4, 6, 7]

const cities1 = ['Kiev', 'Beijing', 'Lima', 'Saratov'];
removeElement(cities1, 'Lima');
removeElement(cities1, 'Berlin'); // нічого не станеться
console.log(cities1); // ['Kiev', 'Beijing', 'Saratov']

// Вправа 2. Видалення кількох елементів

function removeElements(array, ...items) {
  for (const item of items) {
    removeElement(array, item);
  }
}

// Перевірка
const array2 = [1, 2, 3, 4, 5, 6, 7];
removeElements(array2, 5, 1, 6);
console.log(array2); // [2, 3, 4, 7]

const cities2 = ['Kiev', 'Beijing', 'Lima', 'Saratov'];
removeElements(cities2, 'Lima', 'Berlin', 'Kiev');
console.log(cities2); // ['Beijing', 'Saratov']

// Вправа 3. Унікальні елементи

function unique(array) {
  const result = [];
  for (const item of array) {
    // додаємо елемент тільки якщо його ще немає в результаті
    if (!result.includes(item)) {
      result.push(item);
    }
  }
  return result;
}

// Перевірка
console.log(unique([2, 1, 1, 3, 2])); // [2, 1, 3]
console.log(unique(['top', 'bottom', 'top', 'left'])); // ['top', 'bottom', 'left']

// Вправа 4. Різниця двох масивів

function difference(array1, array2) {
  const result = [];
  for (const item of array1) {
    // беремо елементи з першого масиву, яких немає в другому
    if (!array2.includes(item)) {
      result.push(item);
    }
  }
  return result;
}

// Перевірка
console.log(difference([7, -2, 10, 5, 0], [0, 10])); // [7, -2, 5]
console.log(difference(['Beijing', 'Kiev'], ['Kiev', 'London', 'Baghdad'])); // ['Beijing']
