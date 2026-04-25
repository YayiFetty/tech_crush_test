const str = "Nigeria is awesome";

// Extract "Nigeria" using substring()
const country = str.substring(0, 7);
console.log(country);

// Extract "awesome" using slice()
const wordAwesome = str.slice(-7);
console.log(wordAwesome);

// Get "is" using slice()
const wordIs = str.slice(8, 10);
console.log(wordIs);
