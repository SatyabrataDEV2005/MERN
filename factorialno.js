// Function to find factorial of a number
function factorial(num) {
  let fact = 1;

  for (let i = 1; i <= num; i++) {
    fact *= i; // multiply fact by i in each iteration
  }

  return fact;
}

// Example usage:
let number = 5;
console.log("Factorial of " + number + " is: " + factorial(number));
