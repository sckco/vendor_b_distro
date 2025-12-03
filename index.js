const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const vendorBData = require("./data/vendorB_data.json");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json(vendorBData);
});


app.get("/distro", (req, res) => {
  try {
    const filePath = path.join(__dirname, "data", "vendorB_data.json");
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const jsonData = JSON.parse(fileContent);

    res.json(jsonData);
  } catch (error) {
    res.status(500).json({
      message: "Failed to read JSON file",
      error: error.message
    });
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});