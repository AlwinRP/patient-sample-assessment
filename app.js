const express = require("express");

const app = express();

// 🔹 Middlewares
const logger = require("./middlewares/logger");
const errorHandler = require("./middlewares/error");
const notFound = require("./middlewares/notFound");

// 🔹 Routes
const patientRoutes = require("./routes/patients");
const sampleRoutes = require("./routes/sample");

// ==============================
// Global Middlewares
// ==============================
app.use(express.json()); // parse JSON
app.use(logger); // request logging

// ==============================
// Routes
// ==============================
app.use("/patients", patientRoutes);
app.use("/samples", sampleRoutes);

// Health check route (optional but useful)
app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "API is running",
  });
});

// ==============================
// Not Found Middleware
// ==============================
app.use(notFound);

// ==============================
// Error Handling Middleware
// ==============================
app.use(errorHandler);

// ==============================
// Export App
// ==============================
module.exports = app;