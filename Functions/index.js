// 1. Write a function that returns the larger of two numbers.

const larger = (a, b) => {
  return a + b;
};
let result = larger (10, 3);
// console.log (result);

// 2. Write a function that checks whether a number is even.

const isEven = num => {
  if (num % 2 === 0) {
    return `Even Number ${num}`;
  } else {
    return `Odd Number ${num}`;
  }
};
let checkIsEven = isEven (4);
// console.log (checkIsEven);

// 3. Write a function that reverses a string.
const reverseString = string => {
  let reversed = '';
  for (let i = string.length - 1; i >= 0; i--) {
    reversed += string[i];
  }
  return reversed;
};
let checkRevers = reverseString ('Adam');
// console.log (checkRevers);

// 4.Write a function that counts the vowels in a string.

const countVowels = str => {
  let vowels = ['a', 'e', 'i', 'o', 'u'];
  let counts = 0;
  for (let i = 0; i < str.length; i++) {
    for (let j = 0; j < vowels.length; j++) {
      if (str[i] === vowels[j]) counts++;
    }
  }
  return counts;
};
// console.log (countVowels ('onion'));

// 5.Write a function with a default parameter that greets a user.

const greetsUser = (name = 'Ali') => {
  return `Hey ${name} Whats up`;
};
// console.log (greetsUser ('John'));

// 6.Write your own version of map() for arrays.

// 7.Write a function that accepts another function as a callback and applies it to every element of an array.
const iterate = (arr, cb) => {
  for (let i = 0; i < arr.length; i++) {
    cb (arr[i]);
  }
};

const callback = num => {
  console.log (num);
};

iterate ([2, 3, 4, 23], callback);

// 10.Write a function that can accept any number of arguments and returns their average.
const sum = (...numbers) => {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }
  return total;
};
// console.log (sum (1, 2, 3, 4, 5));
