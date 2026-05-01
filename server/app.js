const express = require("express");
const app = express();
const connectDB = require("./config/db");
connectDB();
require("dotenv").config();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Running...");
});

app.listen(5000, () => console.log("Server running"));