const express = require("express");
const myDB = require("./Schema/Db");
const cors = require("cors");

const app = express();
const port = 5050;

app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to the WebTech Server!");
});

// Insert Data
app.post("/connect", (req, res) => {
  const { uname, uemail, umobile, umessage } = req.body;

  console.log(req.body);

  if (!uname || !uemail || !umobile || !umessage) {
    return res.status(400).json({
      error: "Please fill all fields",
    });
  }

  const sql =
    "INSERT INTO webconnect (uname, uemail, umobile, umessage) VALUES (?, ?, ?, ?)";

  myDB.query(
    sql,
    [uname, uemail, umobile, umessage],
    (err, result) => {
      if (err) {
        console.error("Database Error:", err);
        return res.status(500).json({
          error: "Database Error",
        });
      }

      console.log("Data inserted successfully");

      res.status(200).json({
        message: "Data inserted successfully",
      });
    }
  );
});

// Start Server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});