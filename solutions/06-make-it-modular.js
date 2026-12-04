// EXERCISE 6: MAKE IT MODULAR
// This exercise separates reusable directory-filtering logic into another file.
// require() loads that local module; module.exports exposes its function.

// Import our own module. "./" means the file is in this same folder.
const filteredList = require("./filtered-list");

const directory = process.argv[2];
const extension = process.argv[3];

filteredList(directory, extension, (error, matchingFiles) => {
    if (error) {
        console.error(error.message);
        process.exitCode = 1;
        return;
    }

    matchingFiles.forEach((fileName) => console.log(fileName));
});
