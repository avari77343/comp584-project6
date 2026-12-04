// EXERCISE 2: BABY STEPS
// process.argv is an array containing the command-line arguments.
// Items 0 and 1 are the Node executable and this file's path.
// The numbers supplied by the user begin at index 2.

const numbers = process.argv.slice(2).map(Number);

// Array.reduce() adds the values together.
// The initial value 0 also makes an empty list produce a sum of zero.
const sum = numbers.reduce((total, number) => total + number, 0);

console.log(sum);
