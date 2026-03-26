const prompt = require("prompt-sync")();

let n = Number(prompt("Enter a number: "));
let a = 0;
let b = 1;
let found = false;

while (a <= n) {
    if (a === n) {
        found = true;
        break;
    }
    let next = a + b;
    a = b;
    b = next;
}
if (found) {
    console.log("Number is in Fibonacci series");
} else {
    console.log("Number is NOT in Fibonacci series");
}