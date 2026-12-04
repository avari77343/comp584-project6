// HELPER MODULE FOR EXERCISE 6
// This function can be reused by any file that imports this module.
// A callback is used so the caller receives the result after readdir finishes.

const fs = require("fs");
const path = require("path");

module.exports = function listFiles(directory, extension, callback) {
    // Normalize the extension so callers can pass "js" or ".js".
    const normalizedExtension = extension.startsWith(".")
        ? extension
        : "." + extension;

    fs.readdir(directory, (error, fileNames) => {
        // Pass filesystem errors back to the calling file.
        if (error) {
            callback(error);
            return;
        }

        const matchingFiles = fileNames.filter((fileName) =>
            path.extname(fileName) === normalizedExtension
        );

        // Node.js convention: callback(error, result).
        callback(null, matchingFiles);
    });
};
