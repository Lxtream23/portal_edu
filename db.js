const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "portal_edu",
  password: "Urold1light",
  port: 5432,
});

module.exports = pool;
