// Program to count the number of vowels in a string

let str = "JavaScript";
let count = 0;

// Convert to lowercase to handle both uppercase and lowercase vowels
str = str.toLowerCase();

// Loop through each character
for (let i = 0; i < str.length; i++) {
  if (
    str[i] === "a" ||
    str[i] === "e" ||
    str[i] === "i" ||
    str[i] === "o" ||
    str[i] === "u"
  ) {
    count++;
  }
}

console.log("Number of vowels in the string: " + count);
