// EXERCISE 8: HTTP COLLECT
// HTTP response data can arrive in multiple chunks.
// Store each chunk, then combine them when the response emits "end".

const http = require("http");
const url = process.argv[2];

http.get(url, (response) => {
    response.setEncoding("utf8");

    let responseText = "";

    response.on("data", (chunk) => {
        // Append each arriving piece to the complete response string.
        responseText += chunk;
    });

    response.on("end", () => {
        // String.length gives the number of characters in this response.
        console.log(responseText.length);
        console.log(responseText);
    });

    response.on("error", (error) => {
        console.error(error.message);
        process.exitCode = 1;
    });
}).on("error", (error) => {
    console.error(error.message);
    process.exitCode = 1;
});
