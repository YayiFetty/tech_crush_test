//  Section C: filter()
// Question 5
// Given the array below:
// const numbers = [5, 12, 8, 20, 3];

// Use filter() to create a new array that contains only numbers greater than 10.

// Question 6
// Given the array below:
// const ages = [15, 22, 17, 30, 18];
// Use filter() to return only ages that are 18 and above.

const numbers = [5, 12, 8, 20, 3];

const greaterThan = numbers.filter((numb) => {
  return numb > 10;
});
console.log("numbers greater than 10 :", greaterThan);

const ages = [15, 22, 17, 30, 18];
const ageAbove_18 = ages.filter((age) => {
  return age >= 18;
});
console.log("ages greater than 18 :", ageAbove_18);
