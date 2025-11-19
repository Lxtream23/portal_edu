// middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
const JWT_SECRET = "RAHASIA_SUPER_AMAN";

function authMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];

  // format token: Authorization: Bearer TOKEN
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Token tidak ditemukan" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // isi user: { user_id, email }
    next();
  } catch (err) {
    return res.status(403).json({ message: "Token tidak valid" });
  }
}

module.exports = authMiddleware;
