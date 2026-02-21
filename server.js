const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Get all transactions
app.get("/api/transactions", (req, res) => {
  db.query("SELECT * FROM transactions", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

app.delete("/api/transactions/:id", (req, res) => {
  db.query("DELETE FROM transactions WHERE id = ?", 
    [req.params.id], 
    () => res.json({ message: "Deleted" })
  );
});

app.post("/api/transactions", (req, res) => {
  const { title, amount, type, date } = req.body;

  db.query(
    "INSERT INTO transactions (title, amount, type, date) VALUES (?, ?, ?, ?)",
    [title, amount, type, date],
    () => res.json({ message: "Added Successfully" })
  );
});

// Add transaction
app.post("/api/transactions", (req, res) => {
  const { title, amount, type } = req.body;

  db.query(
    "INSERT INTO transactions (title, amount, type) VALUES (?, ?, ?)",
    [title, amount, type],
    () => res.json({ message: "Added Successfully" })
  );
});

app.listen(5000, () =>
  console.log("Server running on http://localhost:5000")
);