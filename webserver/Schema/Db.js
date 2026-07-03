const mysql = require("mysql2");

const myDB = mysql.createConnection({
  host: "localhost",
  user:"root",
  password: "Gowthaman@28", // Use your actual password
  database: "webtech",
});

myDB.connect((err) => {
  if (err) {
    console.log("Error connecting to MySQL:", err);
  } else {
    console.log("Connected to MySQL successfully!");
  }
});

module.exports = myDB;