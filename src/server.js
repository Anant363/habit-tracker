import express from "express";
import "dotenv/config";
import connectDB from "./config/db.js";

const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.json());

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

app.get("/api/habits/:id", (req,res) => {
  const habitId = req.params.id;

  res.status(200).json({
    success: true,
    message: "Habit retrieved successfully",
    data: {
      id: habitId
    }
  });
});

app.post("/api/habits", (req,res) => {
  const { name, description, frequency } = req.body;

  res.status(201).json({
    success: true,
    message: "Habit received successfully",
    data: {
      name,
      description,
      frequency
    }
  });
});

const startServer = async () => {
  await connectDB();

  app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();