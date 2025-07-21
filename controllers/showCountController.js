const { db } = require("../database/db");

//Get Subscription
const getTotalCount = (req, res) => {
  const sql = ` SELECT 
      (SELECT COUNT(*) FROM blog) AS blog_count,
      (SELECT COUNT(*) FROM subscription) AS subscription_count,
      (SELECT COUNT(*) FROM user_contact) AS user_contact_count;
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: "Query failed" });
    if (results.length === 0) {
      return res.status(404).json({ message: "Subscription not found" });
    }
    return res.json(results);
  });
};

module.exports = { getTotalCount };
