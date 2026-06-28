const express = require("express");
const router = express.Router();
const db = require("../db");

// Save Contact Form Data
router.post("/", (req, res) => {
    const { name, email, message } = req.body;

    const sql = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";

    db.query(sql, [name, email, message], (err, result) => {
        if (err) {
            console.log(err);
            res.status(500).json({
                message: "Error saving contact"
            });
        } else {
            res.status(200).json({
                message: "Contact saved successfully"
            });
        }
    });
});

module.exports = router;