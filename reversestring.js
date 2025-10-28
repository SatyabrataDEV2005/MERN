// Program to reverse a string without using built-in methods

let str = "hello";
let reversed = "";

// Loop through the string from end to start
for (let i = str.length - 1; i >= 0; i--) {
  reversed += str[i];
}

console.log("Original string: " + str);
console.log("Reversed string: " + reversed);
