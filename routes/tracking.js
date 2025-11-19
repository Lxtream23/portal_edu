const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  const result = await db.query("SELECT * FROM tracking_events");
  res.json(result.rows);
});

router.post("/", async (req, res) => {
  const { user_id, event_name, event_data } = req.body;

  const result = await db.query(
    `INSERT INTO tracking_events (user_id, event_name, event_data)
     VALUES ($1, $2, $3) RETURNING *`,
    [user_id, event_name, event_data]
  );

  res.json(result.rows[0]);
});

module.exports = router;
