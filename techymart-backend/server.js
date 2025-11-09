const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

// MariaDB connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",       // leave blank if default
  database: "techymartdb"
});

// Check connection
db.connect(err => {
  if (err) console.log("DB Connection Error:", err);
  else console.log("Connected to MariaDB!");
});

// Routes

// Get all sales
app.get("/api/sales", (req, res) => {
  db.query("SELECT * FROM sales", (err, result) => {
    if (err) res.status(500).send(err);
    else res.json(result);
  });
});

// Add sale
app.post("/api/sales", (req, res) => {
  const { product_name, category, price, quantity, sale_date, customer_age } = req.body;
  const sql = "INSERT INTO sales (product_name, category, price, quantity, sale_date, customer_age) VALUES (?,?,?,?,?,?)";
  db.query(sql, [product_name, category, price, quantity, sale_date, customer_age], (err, result) => {
    if (err) res.status(500).send(err);
    else res.json({ message: "Sale added!" });
  });
});

// Delete sale
app.delete("/api/sales/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM sales WHERE sale_id = ?", [id], (err) => {
    if (err) res.status(500).send(err);
    else res.json({ message: "Sale deleted!" });
  });
});

// Analytics - total sales by category
app.get("/api/analytics/category-sales", (req, res) => {
  const sql = `SELECT category, SUM(price*quantity) AS total_sales FROM sales GROUP BY category`;
  db.query(sql, (err, result) => {
    if (err) res.status(500).send(err);
    else res.json(result);
  });
});

const PORT = 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
