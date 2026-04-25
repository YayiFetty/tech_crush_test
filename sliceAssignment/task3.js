const email = "user@example.com";

// Get username using split()
const username = email.split("@")[0];
console.log(username);

// Check if it's a .com domain
const isDotCom = email.endsWith(".com");
console.log(isDotCom);

// Replace "@" with "AT"
const replacedEmail = email.replace("@", "AT");
console.log(replacedEmail);
