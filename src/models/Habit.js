import mongoose from "mongoose";

const habitSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            default: ""
        },
        frequency: {
            type: String,
            enum: ["daily", "weekly", "monthly"],
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Habit = mongoose.model("Habit", habitSchema);

export default Habit;