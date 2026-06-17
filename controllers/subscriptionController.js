const { db } = require("../database/db");

//Get Subscription
const getSubscription = (req, res) => {
  const sql = "SELECT * FROM `subscription` ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: "Query failed" });
    if (results.length === 0) {
      return res.status(404).json({ message: "Subscription not found" });
    }
    return res.json(results);
  });
};

//add Blog
const addSubscription = (req, res) => {
  const { email } = req.body;
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: "Invalid email address" });
  }
  
  const sql = "INSERT INTO `subscription`(`email`) VALUES (?)";
  const values = [email];

  db.query(sql, values, (err, result) => {
    if (err) return res.json({ meg: "error" + err });
    return res.json({ success: "added" });
  });
};

module.exports = { getSubscription, addSubscription };
