// Program to generate Fibonacci series up to 10 terms

let n = 10;  // number of terms
let n1 = 0, n2 = 1, nextTerm;

console.log("Fibonacci Series up to " + n + " terms:");

for (let i = 1; i <= n; i++) {
  console.log(n1);  // print current term
  nextTerm = n1 + n2;  // calculate next term
  n1 = n2;
  n2 = nextTerm;
}
