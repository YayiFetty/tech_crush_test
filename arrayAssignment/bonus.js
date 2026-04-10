// Given the array below:
// const numbers = [10, 15, 20, 25, 30];

// First, use filter() to get numbers greater than 20
// Then, use map() to double the remaining numbers
// 👉 Return the final result as a new array.

const numbers = [10, 15, 20, 25, 30];

const numbersAbove = numbers.filter((numb) => {
  return numb > 20;
});
console.log("numbers greater than 20 : ", numbersAbove);

const doubledNumber = numbersAbove.map((double) => {
  return double * 2;
});
console.log("doubled number of the remaining result :", doubledNumber);
