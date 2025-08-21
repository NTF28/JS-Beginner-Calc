console.log("*********************Welcome to my JavaScript Basic Calculator!*********************");

const prompt = require('prompt-sync')();

let input = prompt("Select either of the Operators: ~ '+' | '-' | '*' | '/' ~  ");
let num1 = parseFloat(prompt("Enter the 'first' number: "));

let num2 = parseFloat(prompt("Enter the 'second' number: "));
let result;

if (input === "+") {
    result = num1 + num2;
} else if (input === "-") {
    result = num1 - num2;
} else if (input === "*") {
    result = num1 * num2;
} else if (input === "/") {
    if (num2 === 0) {
        console.log(Infinity);
        process.exit();
    }
    result = num1 / num2;
} else {
    console.log("Invalid Operation Performed. Try again!");
    process.exit();
}
console.log(`SOLUTION: ${num1} ${input} ${num2} = ${result}`);
