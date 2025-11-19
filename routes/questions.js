const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  const result = await db.query("SELECT * FROM questions");
  res.json(result.rows);
});

router.post("/", async (req, res) => {
  const { quiz_id, question_text, option_a, option_b, option_c, option_d, correct_option } = req.body;

  const result = await db.query(
    `INSERT INTO questions 
    (quiz_id, question_text, option_a, option_b, option_c, option_d, correct_option)
     VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
    [quiz_id, question_text, option_a, option_b, option_c, option_d, correct_option]
  );

  res.json(result.rows[0]);
});

module.exports = router;
