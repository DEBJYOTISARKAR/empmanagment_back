const { db } = require("../database/db");
const fs = require("fs");
const path = require("path");

//Get Blog
const getBlog = (req, res) => {
  const sql = "SELECT * FROM `blog`";

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: "Query failed" });
    if (results.length === 0)
      return res.status(404).json({ message: "Blog not found" });

    return res.json(results);
  });
};

// Get single user
const getBlogDetails = (req, res) => {
  const blogId = req.params.id;
  const sql = "SELECT * FROM `blog` WHERE `id` = ?";

  db.query(sql, [blogId], (err, results) => {
    if (err) return res.status(500).json({ error: "Query failed" });
    if (results.length === 0) {
      return res.status(404).json({ message: "Blog not found" });
    }

    return res.json(results[0]);
  });
};

//add Blog
const addBlog = (req, res) => {
  const { title, description, type, status } = req.body;
  const filePath = req.file ? req.file.path : null;

  const sql =
    "INSERT INTO `blog`(`title`,`description`, `filename`, `type`,`status`) VALUES (?,?, ?, ?,?)";
  const values = [title, description, filePath, type, status];

  db.query(sql, values, (err, result) => {
    if (err) res.status(500).json({ error: "Insert error: " + err });
    return res.json({ success: "added" });
  });
};

// Update Blog
const updateBlog = (req, res) => {
  const blogId = req.params.id;
  const { title, description, type, status } = req.body;
  const filePath = req.file ? req.file.path : null;

  const selectSql = "SELECT `filename` FROM `blog` WHERE `id` = ?";

  db.query(selectSql, [blogId], (selectErr, selectResult) => {
    if (selectErr)
      return res.status(500).json({ error: "Error fetching blog", selectErr });
    if (selectResult.length === 0)
      return res.status(404).json({ message: "Blog not found" });

    const oldFilePath = selectResult[0].filename;

    // 2. Delete old file if new file is uploaded
    if (filePath && oldFilePath) {
      fs.unlink(path.resolve(oldFilePath), (err) => {
        if (err) console.warn("Old file delete failed:", err);
      });
    }
  });
  const sql =
    "UPDATE `blog` SET `title`=?,`description` = ?, `filename`=?,`type` = ?,`status`=? WHERE `id` = ?";
  db.query(
    sql,
    [title, description, filePath, type, status, blogId],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Update failed", err });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Blog not found" });
      }

      return res.json({ success: "Blog updated successfully" });
    }
  );
};

//delete blog
const deleteBlog = (req, res) => {
  const blogId = req.params.id;

  const sql = "DELETE FROM `blog` WHERE `id` = ?";
  db.query(sql, [blogId], (err, result) => {
    if (err) return res.status(500).json({ error: "Failed to delete blog" });

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Blog not found" });
    }

    return res.json({ success: "Blog deleted successfully" });
  });
};

module.exports = { getBlog, addBlog, getBlogDetails, updateBlog, deleteBlog };
