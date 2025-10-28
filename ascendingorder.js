// Function to sort an array in ascending order
function sortAscending(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] > arr[j]) {
        // swap the elements
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }
    }
  }
  return arr;
}

// Example usage:
let numbers = [34, 12, 5, 66, 23, 9];
console.log("Original array:", numbers);
console.log("Sorted array:", sortAscending(numbers));
