 const jwt = require("jsonwebtoken");
const { db } = require("../database/db");

const JWT_SECRET = "UJHNBGVCtiwcvgtnkmnAUNGVWC123450984@#";

const getAdminDetails = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "Username and password required" });
  }

  const sql = "SELECT * FROM `admin` WHERE `username` = ?";
  db.query(sql, [username], (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (results.length === 0)
      return res.status(404).json({ message: "User not found" });

    const user = results[0];
    const isMatch = password === user.password;

    if (!isMatch) return res.status(401).json({ message: "Invalid password" });

    const token = jwt.sign(
      { id: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res.status(200).json({
      id: user.id,
      username: user.username,
      token,
      message: "Login Successful",
    });
  });
};

module.exports = {
  getAdminDetails,
};

