require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/transactions", require("./routes/transactionRoutes"));

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Start server AFTER DB connects
connectDB().then(() => {
  app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
  });
});