const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "12345",
  database: process.env.DB_NAME || "quiz_app2",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

async function init() {
  const conn = await pool.getConnection();
  try {
    await conn.query(`CREATE TABLE IF NOT EXISTS questions (
      id INT AUTO_INCREMENT PRIMARY KEY,
      category VARCHAR(50) NOT NULL,
      question TEXT NOT NULL,
      option_a VARCHAR(255) NOT NULL,
      option_b VARCHAR(255) NOT NULL,
      option_c VARCHAR(255) NOT NULL,
      option_d VARCHAR(255) NOT NULL,
      correct_option ENUM('a','b','c','d') NOT NULL
    ) ENGINE=InnoDB;`);

    await conn.query(`CREATE TABLE IF NOT EXISTS results (
      id INT AUTO_INCREMENT PRIMARY KEY,
      player_name VARCHAR(100) NOT NULL,
      score INT NOT NULL,
      total INT NOT NULL,
      accuracy FLOAT NOT NULL,
      duration_sec INT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB;`);

  } finally {
    conn.release();
  }
}
init().catch(err => {
  console.error("❌ DB Init failed:", err);
});

app.get("/api/health", async (req, res) => {
  try {
    const conn = await pool.getConnection();
    await conn.ping();
    conn.release();
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// Get all questions
app.get("/api/questions", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM questions ORDER BY id ASC");
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to load questions" });
  }
});

// Save a result
app.post("/api/results", async (req, res) => {
  try {
    const { player_name, score, total, accuracy, duration_sec } = req.body;
    if (!player_name || total == null || score == null) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const [r] = await pool.query(
      "INSERT INTO results (player_name, score, total, accuracy, duration_sec) VALUES (?, ?, ?, ?, ?)",
      [player_name, score, total, accuracy, duration_sec || 0]
    );
    res.json({ ok: true, id: r.insertId });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to save result" });
  }
});

// List recent results
app.get("/api/results", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM results ORDER BY created_at DESC LIMIT 50");
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to load results" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});