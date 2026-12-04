// EXERCISE 10: TIME SERVER
// Create a small HTTP server that returns a date formatted as:
// YYYY-MM-DD HH:MM
// The listening port is supplied as the first command-line argument.

const http = require("http");
const url = require("url");

function twoDigits(value) {
    // padStart() adds a leading zero when a value has only one digit.
    return String(value).padStart(2, "0");
}

const server = http.createServer((request, response) => {
    const requestUrl = url.parse(request.url, true);
    const date = new Date(requestUrl.query.iso);

    if (Number.isNaN(date.getTime())) {
        response.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("Invalid ISO date");
        return;
    }

    const formattedTime =
        date.getFullYear() + "-" +
        twoDigits(date.getMonth() + 1) + "-" +
        twoDigits(date.getDate()) + " " +
        twoDigits(date.getHours()) + ":" +
        twoDigits(date.getMinutes());

    response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    response.end(formattedTime);
});

const port = Number(process.argv[2]);
server.listen(port);
