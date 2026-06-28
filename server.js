const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

// Import Database Connection
const db = require("./db");

// Import Routes
const contactRoutes = require("./routes/contact");

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Default Route
app.get("/", (req, res) => {
    res.send("Welcome to Chanda Haritha's Portfolio Backend");
});

// Contact API Route
app.use("/api/contact", contactRoutes);

// Server Port
const PORT = 5000;

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
app.get("/contacts", (req, res) => {
    const sql = "SELECT * FROM contacts";

    db.query(sql, (err, result) => {
        if (err) {
            console.log(err);
            res.status(500).send("Error");
        } else {
            res.json(result);
        }
    });
});