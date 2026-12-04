// EXERCISE 5: FILTERED LS
// fs.readdir() asynchronously lists the names inside a directory.
// The extension is passed without a leading dot (for example, "js").

const fs = require("fs");
const path = require("path");

const directory = process.argv[2];
const extension = "." + process.argv[3];

fs.readdir(directory, (error, fileNames) => {
    if (error) {
        console.error(error.message);
        process.exitCode = 1;
        return;
    }

    // Filter keeps only file names whose ending matches the requested extension.
    // The callback supplied to filter() is called once for each name.
    const matchingFiles = fileNames.filter((fileName) =>
        path.extname(fileName) === extension
    );

    // Print one matching file name per line, as required by the workshop.
    matchingFiles.forEach((fileName) => console.log(fileName));
});
