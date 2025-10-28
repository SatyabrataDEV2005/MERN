 // Create 5 objects abd print last 4, first 4 and middle 2 objects
const objects = [
  { id: 1, name: "Akash" },
  { id: 2, name: "Bravo" },
  { id: 3, name: "Madhu" },
  { id: 4, name: "Satya" },
  { id: 5, name: "piyush" },
];

//Print last 4 objects
console.log("Last 4 objects:");
console.log(objects.slice(1));

//Print first 4 objects
console.log("First 4 objects:");
console.log(objects.slice(0, 4));

// Print middle 2 objects (objects at index 1 and 2)
console.log("Middle 2 objects:");
console.log(objects.slice(1, 3));
for (i=0;i<=4;i++) {
    objects.pop();
}