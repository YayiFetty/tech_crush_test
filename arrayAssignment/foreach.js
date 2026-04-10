// const numbers = [2, 4, 6, 8, 10];
// Use forEach() to print each number multiplied by 2.

const numbers = [2, 4, 6, 8, 10];

numbers.forEach(function (numb) {
  console.log("each number multiplied : ", numb * 2);
});

// Question 2
// Given the array below:
// const names = ["Esther", "John", "Ada", "Mike"];
const names = ["Esther", "John", "Ada", "Mike"];
names.forEach((name) => {
  console.log("Hello", name + "!");
});
