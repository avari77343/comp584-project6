// EXERCISE 9: JUGGLING ASYNC
// Make three HTTP requests at the same time, but print their results
// in the same order as the URLs were supplied on the command line.

const http = require("http");
const urls = process.argv.slice(2);

// The array position preserves the original URL order.
const results = new Array(urls.length);
let completedRequests = 0;

urls.forEach((url, index) => {
    http.get(url, (response) => {
        response.setEncoding("utf8");

        let responseText = "";

        response.on("data", (chunk) => {
            responseText += chunk;
        });

        response.on("end", () => {
            // Save the response at its original index, not its completion order.
            results[index] = responseText;
            completedRequests += 1;

            // Print only after all requests have completed.
            if (completedRequests === urls.length) {
                results.forEach((result) => console.log(result));
            }
        });

        response.on("error", (error) => {
            console.error(error.message);
            process.exitCode = 1;
        });
    }).on("error", (error) => {
        console.error(error.message);
        process.exitCode = 1;
    });
});
