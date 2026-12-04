// EXERCISE 11: HTTP FILE SERVER
// Serve the file named on the command line to every incoming HTTP request.
// createReadStream() reads a file in chunks instead of loading the whole file
// into memory at once. pipe() sends those chunks to the HTTP response.

const http = require("http");
const fs = require("fs");

const port = Number(process.argv[2]);
const filePath = process.argv[3];

const server = http.createServer((request, response) => {
    response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });

    const fileStream = fs.createReadStream(filePath);

    // pipe() connects the readable file stream to the writable response stream.
    fileStream.pipe(response);

    fileStream.on("error", (error) => {
        console.error(error.message);

        // If the response has not started, return an HTTP error status.
        if (!response.headersSent) {
            response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        }
        response.end("Unable to read requested file.");
    });
});

server.listen(port);
