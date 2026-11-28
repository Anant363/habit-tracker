
import express from "express";

const app = express();

const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Welcome to Habit Tracker API!");
});

app.get("/api/habits", (req,res) => {
  res.status(200).json({
    success: true,
    message: "Habits retrieved successfully",
    data: []
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
