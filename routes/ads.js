const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  const result = await db.query("SELECT * FROM ads");
  res.json(result.rows);
});

router.post("/", async (req, res) => {
  const { name, image_url, target_url, placement } = req.body;

  const result = await db.query(
    `INSERT INTO ads (name, image_url, target_url, placement)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [name, image_url, target_url, placement]
  );

  res.json(result.rows[0]);
});

module.exports = router;
