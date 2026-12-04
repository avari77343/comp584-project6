// EXERCISE 7: HTTP CLIENT
// The built-in http module can make HTTP requests without an extra package.
// The URL is provided as the first command-line argument.

const http = require("http");
const url = process.argv[2];

http.get(url, (response) => {
    // Set text encoding so each data chunk is a JavaScript string.
    response.setEncoding("utf8");

    // A response may arrive in several chunks, so listen for every "data" event.
    response.on("data", (chunk) => {
        console.log(chunk);
    });

    response.on("error", (error) => {
        console.error(error.message);
        process.exitCode = 1;
    });
}).on("error", (error) => {
    // This catches request-level problems such as connection failures.
    console.error(error.message);
    process.exitCode = 1;
});
