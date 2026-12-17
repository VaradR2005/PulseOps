const express = require("express");
const cors = require("cors");
require("dotenv").config();

const usageRoutes = require("./routes/usageRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "PulseOps API is running",
  });
});

// Usage routes
app.use("/api/usage", usageRoutes);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`PulseOps API running on port ${PORT}`);
});