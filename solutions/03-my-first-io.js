// EXERCISE 3: MY FIRST I/O!
// The fs (File System) module provides methods for working with files.
// readFileSync() is synchronous: Node.js waits until the file is read.
// The second argument, "utf8", tells Node.js to return text rather than a Buffer.

const fs = require("fs");
const filePath = process.argv[2];

const fileContents = fs.readFileSync(filePath, "utf8");

// Splitting on newline characters lets us count the line breaks.
// The exercise asks for the number of newline characters, not total lines.
const newlineCount = fileContents.split("\n").length - 1;

console.log(newlineCount);
