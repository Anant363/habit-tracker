import express from "express";
import "dotenv/config";
import connectDB from "./config/db.js";
import Habit from "./models/Habit.js"

const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to Habit Tracker API!");
});

app.get("/api/habits", async (req,res) => {
  try {
    const habits = await Habit.find();

    res.status(200).json({
      success:true,
      message: "Habits retrieved successfully",
      data: habits
    });
  } catch(error) {
    res.status(500).json({
      success:false,
      message: error.message
    });
  }
});

app.get("/api/habits/:id", async (req,res) => {
  try {
    const habitId = req.params.id;

    const habit = await Habit.findById(habitId);

    if(!habit) {
      return res.status(404).json({
        success: false,
        message: "Habit not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Habit retrieved successfully",
      data: habit
    });
  } catch(error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

app.patch("/api/habits/:id", async (req, res) => {
  try {
    const habitId = req.params.id;

    const updatedHabit = await Habit.findByIdAndUpdate(
      habitId,
      req.body,
      {
        returnDocument: "after",
        runValidators: true
      }
    );

    if (!updatedHabit) {
      return res.status(404).json({
        success: false,
        message: "Habit not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Habit updated successfully",
      data: updatedHabit
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

app.delete("/api/habits/:id", async (req, res) => {
  try {
    const habitId = req.params.id;

    const deletedHabit = await Habit.findByIdAndDelete(habitId);

    if (!deletedHabit) {
      return res.status(404).json({
        success: false,
        message: "Habit not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Habit deleted successfully",
      data: deletedHabit
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

app.post("/api/habits", async (req,res) => {
  try {
    const { name, description, frequency } = req.body;
    
    const newHabit = await Habit.create({
      name,
      description,
      frequency
    });

    res.status(201).json({
      success: true,
      message: "Habit created successfully",
      data: newHabit
    });

  } catch(error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

const startServer = async () => {
  await connectDB();

  app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();