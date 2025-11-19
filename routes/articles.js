const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  const result = await db.query("SELECT * FROM articles");
  res.json(result.rows);
});

router.post("/", async (req, res) => {
  const { title, slug, content, author_id, category_id } = req.body;
  const result = await db.query(
    `INSERT INTO articles (title, slug, content, author_id, category_id)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [title, slug, content, author_id, category_id]
  );
  res.json(result.rows[0]);
});

module.exports = router;
