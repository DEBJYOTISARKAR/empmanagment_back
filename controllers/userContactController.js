const { db } = require("../database/db");

//Get Subscription
const getUserContact = (req, res) => {
  const sql = "SELECT * FROM `user_contact` ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: "Query failed" });
    if (results.length === 0)
      return res.status(404).json({ message: "Subscription not found" });

    return res.json(results);
  });
};

//add Blog
const addUserContact = (req, res) => {
  const {
    name,
    email,
    company_name,
    designation,
    contact_number,
    location,
    message,
  } = req.body;

  const sql =
    "INSERT INTO `user_contact`(`name`, `email`, `company_name`, `designation`, `contact_number`, `location`, `message`) VALUES (?,?,?,?,?,?,?)";
  const values = [
    name,
    email,
    company_name,
    designation,
    contact_number,
    location,
    message,
  ];

  db.query(sql, values, (err, result) => {
    if (err) return res.json({ meg: "error" + err });
    return res.json({ success: "added" });
  });
};

module.exports = { getUserContact, addUserContact };
