// Program to find the largest and smallest numbers in an array

let numbers = [12, 45, 2, 67, 34, 89, 1];
let largest = numbers[0];
let smallest = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > largest) {
    largest = numbers[i];
  }
  if (numbers[i] < smallest) {
    smallest = numbers[i];
  }
}

console.log("Array: " + numbers);
console.log("Largest number: " + largest);
console.log("Smallest number: " + smallest);
