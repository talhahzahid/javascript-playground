// reverse string
function reverseString (str) {
  let reverse = '';
  for (let i = str.length - 1; i >= 0; i--) {
    reverse += str[i];
  }
  return reverse;
}
// console.log (reverseString ('John'));

// largest array

function findLargestArr (arr) {
  let largest = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  return largest;
}
console.log (findLargestArr ([1, 2, 3, 4, 5]));
