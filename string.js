let stringText = "This is a class on string methods";
console.log(stringText.length);
let str = "Hello, world!";

let trimStr = str.trim();
let frontTriStr = str.trimStart();
let backTrimStr = str.trimEnd();
console.log(trimStr, frontTriStr, backTrimStr);

let signUpName = " Yayifetty";
let signInName = "Yayifetty";
// trim(), trimStart(), trimEnd()

if (signUpName.trim() === signInName) {
  console.log("Welcome Back");
} else {
  console.log("invalid login");
}

// indexOf(), includes();

// startsWith(), endsWith();
