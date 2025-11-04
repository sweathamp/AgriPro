const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "Frontend")));
app.use(express.json());

// simple endpoints (mock responses)
app.post("/login", (req, res) => res.json({ message: "Login successful!" }));
app.post("/signup", (req, res) => res.json({ message: "Signup successful!" }));
app.post("/service", (req, res) => res.json({ message: "Service booked!" }));
app.post("/training", (req, res) => res.json({ message: "Training booked!" }));
app.post("/contact", (req, res) => res.json({ message: "Query sent!" }));

app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
