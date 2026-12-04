// EXERCISE 13: HTTP JSON API SERVER
// This server exposes two GET endpoints:
// /api/parsetime?iso=... returns hour, minute, and second.
// /api/unixtime?iso=... returns milliseconds since January 1, 1970.

const http = require("http");
const url = require("url");

const server = http.createServer((request, response) => {
    const requestUrl = url.parse(request.url, true);
    const date = new Date(requestUrl.query.iso);

    // Reject missing or invalid dates with a clear client error.
    if (!requestUrl.query.iso || Number.isNaN(date.getTime())) {
        response.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
        response.end(JSON.stringify({ error: "A valid iso query parameter is required." }));
        return;
    }

    let result;

    if (requestUrl.pathname === "/api/parsetime") {
        result = {
            hour: date.getHours(),
            minute: date.getMinutes(),
            second: date.getSeconds()
        };
    } else if (requestUrl.pathname === "/api/unixtime") {
        result = {
            unixtime: date.getTime()
        };
    } else {
        response.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
        response.end(JSON.stringify({ error: "Endpoint not found." }));
        return;
    }

    response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify(result));
});

const port = Number(process.argv[2]);
server.listen(port);
