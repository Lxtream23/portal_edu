const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require("bcryptjs");

// ====================================
// GET semua user
// ====================================
router.get("/", async (req, res) => {
  try {
    const result = await db.query("SELECT id, username, email, role FROM users");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ====================================
// CREATE user (Admin Only)
// ====================================
router.post("/", async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "username, email, password wajib diisi" });
    }

    // hash password sebelum disimpan
    const hashedPassword = await bcrypt.hash(password, 10);

    const userRole = role || "user"; // default role

    const result = await db.query(
      `INSERT INTO users (username, email, password_hash, role) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, username, email, role`,
      [username, email, hashedPassword, userRole]
    );

    res.json({
      message: "User berhasil dibuat",
      user: result.rows[0],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
