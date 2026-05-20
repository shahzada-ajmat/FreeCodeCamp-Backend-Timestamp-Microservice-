let express = require('express');
let app = express();

// 1. Serve static files (for the landing page UI layout)
app.use("/public", express.static(__dirname + "/public"));

// 2. Serve the home page
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/views/index.html");
});

// 3. The Timestamp API Endpoint logic
app.get("/api/:date?", (req, res) => {
  const dateParam = req.params.date;
  let date;

  // Scenario A: If the date parameter is missing, use the current date/time
  if (!dateParam) {
    date = new Date();
  } else {
    // Scenario B: If the parameter is purely numbers, treat it as a Unix timestamp integer
    if (/^\d+$/.test(dateParam)) {
      date = new Date(parseInt(dateParam));
    } else {
      // Scenario C: Treat it as a standard date string string (e.g., "2015-12-25")
      date = new Date(dateParam);
    }
  }

  // Scenario D: Handle invalid dates
  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  // Final Output: Send back the correct schema
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// CRITICAL: Keep this at the bottom
module.exports = app;