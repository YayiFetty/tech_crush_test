//if - else :: decision making

let userAge = 16;

if (userAge >= 18) {
  console.log("welcome to the fettyClub");
} else {
  console.log("sorry, you can not enter the club!");
}

let gender = "female";

if (gender === "female") {
  console.log("welcome to the ladies party");
} else if (gender === "male") {
  console.log("welcome to the male party");
} else if (gender === "other") {
  console.log("welcome to the other party");
} else {
  console.log("we don't have parte for you!");
}

let username = "esther";
let password = "password123";

if (username === "esther" && password === "password123") {
  console.log("login successfully");
} else if (username === "esther" || password === "password123") {
  console.log("password or username is correct");
} else {
  console.log("login failed");
}
