// Question 3
// Given the array below:
// const numbers = [1, 2, 3, 4, 5];
// Use map() to create a new array where each number is squared.

// Question 4
// Given the array below:
// const prices = [100, 200, 300];
// Use map() to create a new array where each price has a 10% discount applied.

const numbers = [1, 2, 3, 4, 5];
const squared = numbers.map((numb) => {
  return numb * numb;
});
console.log("squared result :", squared);

const prices = [100, 200, 300];
const discountPercent = 0.1; //10% is 0.1
const discount = prices.map((price) => {
  return price - price * 0.1;
});
console.log("10 % discount :", discount);
