require("dotenv").config();
const express = require("express");
const app = express();
const connectDB = require("./config/db");
connectDB();

console.log("MONGO:", process.env.MONGO_URI);

app.use(express.json());
app.use("/api/users", require("./routes/UserRoutes"));
app.use("/api/customers", require("./routes/CustomerRoutes"));

app.get("/", (req, res) => {
  res.send("API Running...");
});

app.listen(5000, () => console.log("Server running"));
