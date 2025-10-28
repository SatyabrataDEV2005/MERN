// Program to remove duplicate values from an array

let numbers = [1, 2, 3, 2, 4, 1, 5, 3];
let unique = [];

for (let i = 0; i < numbers.length; i++) {
  if (!unique.includes(numbers[i])) {
    unique.push(numbers[i]);
  }
}

console.log("Original array:", numbers);
console.log("Array without duplicates:", unique);
