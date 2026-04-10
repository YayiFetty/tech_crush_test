let object = {
  name: "Yayi",
  age: 31,
  profession: "developer",
};

const numbers = [1, 2, 3, 4, 5];

const double = numbers.map((number) => {
  return number ** 2;
});
console.log("the doubled number", double);

const scores = [250, 300, 350, 200, 400, 180, 100];
const scoresGreater = scores.filter((score) => {
  return score >= 300;
});
console.log("scores greater than 300", scoresGreater);

const sum = [2000, 3000, 400, 100, 600];
const sumAll = sum.reduce((total, arr) => {
  return total + arr;
}, 0);
console.log("sum all ", sumAll);

const colors = ["blue", "yellow", "red"];
colors.pop("red");
console.log("remove red", colors);
colors.push("green");
console.log("add green", colors);
