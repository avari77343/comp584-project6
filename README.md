# COMP-584 Project 6 — Learn You Node

**Student:** av  
**Course:** COMP-584  
**Project:** 6 — Learn You Node

This repository contains commented Node.js solutions for all 13 exercises listed in the COMP-584 Week 11 slides and the Learn You Node workshop.

> **Completion screenshot:** 

![Learn You Node workshop completion screenshot](screenshots/learnyounode-completed.png)

## Requirements (add ".cmd" if it doesn't work)

- Install a current supported Node.js release.
- Install the workshop globally:
  ```powershell
  npm install -g learnyounode
  ```
- Confirm it launches:
  ```powershell
  learnyounode
  ```

## Exercise solutions

Run commands from the `solutions` directory. The exercise filenames are descriptive; when using `learnyounode verify`, first select the matching exercise in the workshop, then pass the corresponding solution file.

| # | Workshop exercise | Solution file | Main concepts |
|---:|---|---|---|
| 1 | HELLO WORLD | `01-hello-world.js` | `console.log`, stdout |
| 2 | BABY STEPS | `02-baby-steps.js` | `process.argv`, arrays, `map`, `reduce` |
| 3 | MY FIRST I/O! | `03-my-first-io.js` | `fs.readFileSync`, strings |
| 4 | MY FIRST ASYNC I/O! | `04-my-first-async-io.js` | `fs.readFile`, callbacks, errors |
| 5 | FILTERED LS | `05-filtered-ls.js` | `fs.readdir`, `path.extname`, `filter` |
| 6 | MAKE IT MODULAR | `06-make-it-modular.js`, `filtered-list.js` | `require`, `module.exports`, callbacks |
| 7 | HTTP CLIENT | `07-http-client.js` | `http.get`, response events |
| 8 | HTTP COLLECT | `08-http-collect.js` | data chunks, `end`, string accumulation |
| 9 | JUGGLING ASYNC | `09-juggling-async.js` | concurrent requests, indexed results |
| 10 | TIME SERVER | `10-time-server.js` | HTTP server, URL query, `Date` |
| 11 | HTTP FILE SERVER | `11-http-file-server.js` | `fs.createReadStream`, streams, `pipe` |
| 12 | HTTP UPPERCASERER | `12-http-uppercaserer.js` | `Transform` stream, HTTP POST |
| 13 | HTTP JSON API SERVER | `13-http-json-api-server.js` | routes, query strings, JSON |

## How to verify each lesson

1. Open PowerShell in the repository folder.
2. Start the workshop:
   ```powershell
   learnyounode
   ```
3. Use the arrow keys to select a lesson and press Enter.
4. Read the workshop's instructions and hints.
5. In a second terminal, run the corresponding solution from the `solutions` folder. For example:
   ```powershell
   node .\solutions\01-hello-world.js
   ```
6. Run the workshop verification command using the solution path:
   ```powershell
   learnyounode verify .\solutions\01-hello-world.js
   ```
7. Repeat for all 13 lessons. The workshop must report PASS for each exercise.

The workshop may require its own expected file naming and active lesson selection. If a check does not accept a descriptive filename, copy that solution's contents into the exact filename requested by the exercise (for example, `hello-world.js`) and verify that file.

## Running the server exercises

Use an available port, such as `3000`.

**Exercise 10 — Time Server**
```powershell
node .\solutions\10-time-server.js 3000
```
Open:
`http://localhost:3000/api?iso=2013-08-10T12:10:15.474Z`

**Exercise 11 — HTTP File Server**
```powershell
node .\solutions\11-http-file-server.js 3000 .\README.md
```
Then visit `http://localhost:3000`.

**Exercise 12 — HTTP Uppercaserer**
```powershell
node .\solutions\12-http-uppercaserer.js 3000
```
Send a POST request with a text body to `http://localhost:3000`.

**Exercise 13 — HTTP JSON API Server**
```powershell
node .\solutions\13-http-json-api-server.js 3000
```
Try:
- `http://localhost:3000/api/parsetime?iso=2013-08-10T12:10:15.474Z`
- `http://localhost:3000/api/unixtime?iso=2013-08-10T12:10:15.474Z`

Stop a running server with **Ctrl+C**.

## Screenshot instructions

After every exercise displays PASS:

1. Run `learnyounode` again.
2. Confirm the menu shows all 13 lessons as completed.
3. Maximize the terminal so the full list is visible.
4. Take a screenshot with **Win + Shift + S**.
5. Save it as `screenshots/learnyounode-completed.png`.
6. Commit the screenshot and README to GitHub.

Do not use a recreated or edited image as proof of completion.

## References

Primary course reference:
- COMP-584 Week 11 lecture slides, especially pages 7–14 (workshop overview, installation, exercise workflow, and verification).

Official workshop:
- [Learn You The Node.js For Much Win! — workshopper/learnyounode](https://github.com/workshopper/learnyounode)
- [Official exercise list](https://github.com/workshopper/learnyounode/tree/master/exercises)

Official Node.js documentation:
- [Node.js API documentation](https://nodejs.org/api/)
- [File system (`fs`)](https://nodejs.org/api/fs.html)
- [HTTP (`http`)](https://nodejs.org/api/http.html)
- [Path (`path`)](https://nodejs.org/api/path.html)
- [URL (`url`)](https://nodejs.org/api/url.html)
- [Streams (`stream`)](https://nodejs.org/api/stream.html)
- [Process (`process`)](https://nodejs.org/api/process.html)

The solutions are original implementations written for this assignment. The workshop problem descriptions and hints were used to understand expected behavior; the official Node.js documentation above is cited for API reference. No third-party code snippets were copied.


https://avari77343.github.io/comp584-project6/
