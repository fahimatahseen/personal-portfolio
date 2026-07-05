const express = require("express");
const mysql =  require("mysql2");

const app = express();
app.use(express.static(__dirname));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const PORT = 3000;
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Mysql@2026",
  database: "portfolio_db"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed");
    return;
  }
  console.log("Connected to MySQL");
});

app.get("/", (req, res) => {
    res.send("Welcome to My Personal Portfolio Backend!");
});

app.listen(PORT, () => {
    app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  const sql = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";

  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.log(err);
      return res.send("Error saving data");
    }

    res.send("Contact details saved successfully!");
  });
});
    console.log(`Server is running at http://localhost:${PORT}`);
});