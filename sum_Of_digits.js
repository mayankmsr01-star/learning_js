const prompt = require("prompt-sync")();

let num = Number(prompt("Enter a number: "));
let sum = 0;
let count = 0;

while (num > 0) {
    let digit = num % 10;
    sum = sum + digit;
    num = Math.floor(num / 10);
    count++;
}
console.log("Sum of digits =", sum);
console.log(count);