/**
 * Functionality: Mongoose model representing a Task in the database.
 * Date Written: 06 July 2026
 * Owner: Pradip Kumar
 */
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    dueDate: {
      type: Date,
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },
    status: {
      type: String,
      enum: ["To Do", "In Progress", "Done"],
      default: "To Do",
    },
    // Used for persisting drag-and-drop order within a status column
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Common query pattern: fetch a user's tasks filtered by status/priority
taskSchema.index({ user: 1, status: 1, priority: 1 });

module.exports = mongoose.model("Task", taskSchema);
