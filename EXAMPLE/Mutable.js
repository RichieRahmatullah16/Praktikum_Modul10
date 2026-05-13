//let number = [1, 2, 3];
//number.push(4);
//console.log(number); // Output: [1, 2, 3, 4]

let numbers = [1, 2, 3];
let newNumbers = [...numbers, 4];
console.log(newNumbers); // Output: [1, 2, 3, 4]
console.log(numbers); // Output: [1, 2, 3]