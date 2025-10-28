let a = [19,17,16,2222,21]

// find prime numbers in array

const arr = [19, 17, 16, 2222, 21];

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

const primeFlags = arr.map(isPrime);
console.log("Prime flags:", primeFlags);
