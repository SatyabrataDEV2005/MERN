// Program to check whether a string is a palindrome

let str = "madam";
let reversed = "";

// Reverse the string manually
for (let i = str.length - 1; i >= 0; i--) {
  reversed += str[i];
}

if (str === reversed) {
  console.log(str + " is a palindrome");
} else {
  console.log(str + " is not a palindrome");
}
