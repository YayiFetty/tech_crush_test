const names = "John,Jane,Doe";

// Split into an array using comma
const namesArray = names.split(",");
console.log(namesArray);

// Join with space instead
const joinedNames = namesArray.join(" ");
console.log(joinedNames);

const path = "/user/home/docs";

// Split by "/"
const pathArray = path.split("/");
console.log(pathArray);

// Get "home" using split & index
const homeFolder = pathArray[2];
console.log(homeFolder);
