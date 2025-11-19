const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  const result = await db.query("SELECT * FROM users");
  res.json(result.rows);
});

router.post("/", async (req, res) => {
  const { name, email, password_hash, role } = req.body;
  const result = await db.query(`INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING *`, [name, email, password_hash, role]);
  res.json(result.rows[0]);
});

module.exports = router;
