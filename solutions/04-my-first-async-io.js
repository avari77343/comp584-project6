// EXERCISE 4: MY FIRST ASYNC I/O!
// This version uses fs.readFile(), which is asynchronous.
// Node.js starts reading the file and continues running other work.
// When the read finishes, the callback receives an error (if any) and the data.

const fs = require("fs");
const filePath = process.argv[2];

fs.readFile(filePath, "utf8", (error, fileContents) => {
    // Always handle a possible error before using the file contents.
    if (error) {
        console.error(error.message);
        process.exitCode = 1;
        return;
    }

    const newlineCount = fileContents.split("\n").length - 1;
    console.log(newlineCount);
});
