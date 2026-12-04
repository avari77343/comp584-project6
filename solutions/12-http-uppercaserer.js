// EXERCISE 12: HTTP UPPERCASERER
// Receive an HTTP POST body, convert its text to uppercase, and send it back.
// Transform is a built-in stream class. It processes data as it flows through.

const http = require("http");
const { Transform } = require("stream");

const port = Number(process.argv[2]);

const uppercaseTransform = new Transform({
    transform(chunk, encoding, callback) {
        // Convert each Buffer chunk to text, uppercase it, then pass it onward.
        callback(null, chunk.toString().toUpperCase());
    }
});

const server = http.createServer((request, response) => {
    if (request.method !== "POST") {
        response.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("Please send a POST request.");
        return;
    }

    response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });

    // Pipe request body -> uppercase transform -> response.
    request.pipe(uppercaseTransform).pipe(response);
});

server.listen(port);
