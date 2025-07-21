const express = require("express");
const cors = require("cors");

const { dbConnect } = require("./database/db");
const routes = require("./routes/routes");

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(express.json()); // For parsing JSON body

// All the Routes
app.use("/api", routes);

app.use("/uploads", express.static("uploads")); // For Uploaded Files

// Start the server
app.listen(port, async () => {
  await dbConnect();
  console.log(`Server running at http://localhost:${port}`);
});
