//const { reverse } = require("dns");

for (let i = 0; i <= 3; i = i + 2) {
  console.log(i);
}

let arrayOfNames = ["Esther", "Adina", "John", "jane", "yayoo"];
for (let i = 0; i < arrayOfNames.length; i++) {
  console.log(arrayOfNames[i]);
}

// to reverse it

for (let i = arrayOfNames.length - 1; i >= 0; i--) {
  console.log("Array in reverse way :", arrayOfNames[i]);
}
