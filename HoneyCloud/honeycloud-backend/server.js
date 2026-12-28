const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const attackRoutes = require("./routes/attackRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect DB
connectDB();

// Routes
app.use("/api", attackRoutes);

// Health check route
app.get("/", (req, res) => {
  res.send("HoneyCloud Backend is Running...");
});

// Error handler (basic)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});

// 🔹 Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});