
const express = require("express");
const cors = require("cors");
const tasksRouter = require("./routes/tasks");

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || "*"
}));

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    ok: true,
    message: "Student Task Tracker API is running"
  });
});

// Task CRUD routes
app.use("/api/tasks", tasksRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "Invalid JSON body"
    });
  }

  res.status(500).json({
    message: "Internal server error"
  });
});

module.exports = app;
