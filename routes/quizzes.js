const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  const result = await db.query("SELECT * FROM quizzes");
  res.json(result.rows);
});

router.post("/", async (req, res) => {
  const { lesson_id, title } = req.body;

  const result = await db.query(
    `INSERT INTO quizzes (lesson_id, title)
     VALUES ($1, $2) RETURNING *`,
    [lesson_id, title]
  );

  res.json(result.rows[0]);
});

module.exports = router;
