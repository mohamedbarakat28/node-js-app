const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

// Main route
app.get("/", (req, res) => {
    res.send("🚀 App Runner Node.js App is Running Successfully!");
});

// Health check (App Runner optional)
app.get("/health", (req, res) => {
    res.status(200).send("OK");
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
