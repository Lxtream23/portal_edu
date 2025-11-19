const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  const result = await db.query("SELECT * FROM lessons");
  res.json(result.rows);
});

router.post("/", async (req, res) => {
  const { course_id, title, content, video_url, order_index } = req.body;

  const result = await db.query(
    `INSERT INTO lessons (course_id, title, content, video_url, order_index)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [course_id, title, content, video_url, order_index]
  );

  res.json(result.rows[0]);
});

module.exports = router;
