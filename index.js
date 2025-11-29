const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Node.js App Deployed on EC2 using GitHub Actions!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
