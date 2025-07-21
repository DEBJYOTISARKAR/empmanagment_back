const mysql = require("mysql");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "nxtgen",
});

const dbConnect = async () => {
  db.connect((err) => {
    if (err) {
      console.error("MySQL connection error: ", err);
      return process.exit(0);
    }
    console.log("Connected to MySQL");
  });
};

module.exports = { db, dbConnect };
