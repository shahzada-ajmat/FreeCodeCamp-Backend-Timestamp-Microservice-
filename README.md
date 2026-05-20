# FreeCodeCamp Backend (Timestamp Microservice)

A simple API built with Node.js and Express that handles time and date conversions. This is the first project for the freeCodeCamp Back End Development and APIs Certification.

## Features
* **Date Parsing:** Accepts a valid date string (e.g., `2015-12-25`) and returns a JSON object with the Unix timestamp and UTC string.
* **Unix Parsing:** Accepts a valid Unix timestamp (e.g., `1451001600000`) and returns the corresponding UTC string.
* **Current Time:** If no date is provided, the API automatically returns the current time.
* **Error Handling:** Returns `{ error: "Invalid Date" }` for incorrectly formatted inputs.

## Technologies Used
* Node.js
* Express.js
* JavaScript