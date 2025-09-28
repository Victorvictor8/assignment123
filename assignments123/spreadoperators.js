const arr = [1, 2, 3];
const arr2 = [...arr, 4, 5, 6];
const merged = [...arr, ...arr2];
console.log("Merged Array:", merged);
const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 };
console.log("Merged Object:", obj2);

