/**
 * Functionality: Handles CRUD operations for tasks (create, read, update, delete, reorder).
 * Date Written: 07 July 2026
 * Owner: Pradip Kumar
 */
const asyncHandler = require("express-async-handler");
const Task = require("../models/Task");

// @desc    Get all tasks for logged-in user (optionally filtered)
// @route   GET /api/tasks?status=To%20Do&priority=High
// @access  Private
const getTasks = asyncHandler(async (req, res) => {
  const { status, priority } = req.query;

  const filter = { user: req.user._id };
  if (status) filter.status = status;
  if (priority) filter.priority = priority;

  const tasks = await Task.find(filter).sort({ status: 1, order: 1, createdAt: -1 });

  res.status(200).json({ success: true, count: tasks.length, data: tasks });
});

// @desc    Get a single task
// @route   GET /api/tasks/:id
// @access  Private
const getTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  res.status(200).json({ success: true, data: task });
});

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
const createTask = asyncHandler(async (req, res) => {
  const { title, description, dueDate, priority, status } = req.body;

  if (!title) {
    res.status(400);
    throw new Error("Title is required");
  }

  // New tasks go to the top of their column
  const task = await Task.create({
    user: req.user._id,
    title,
    description,
    dueDate,
    priority,
    status,
    order: 0,
  });

  res.status(201).json({ success: true, data: task });
});

// @desc    Update a task (fields, status, priority, etc.)
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = asyncHandler(async (req, res) => {
  let task = await Task.findOne({ _id: req.params.id, user: req.user._id });

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  const allowedFields = ["title", "description", "dueDate", "priority", "status", "order"];
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      task[field] = req.body[field];
    }
  });

  await task.save();

  res.status(200).json({ success: true, data: task });
});

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  await task.deleteOne();

  res.status(200).json({ success: true, data: { id: req.params.id } });
});

// @desc    Reorder/move tasks after a drag-and-drop action
// @route   PATCH /api/tasks/reorder
// @access  Private
// @body    { tasks: [{ id, status, order }, ...] }
const reorderTasks = asyncHandler(async (req, res) => {
  const { tasks } = req.body;

  if (!Array.isArray(tasks) || tasks.length === 0) {
    res.status(400);
    throw new Error("tasks must be a non-empty array of { id, status, order }");
  }

  const bulkOps = tasks.map(({ id, status, order }) => ({
    updateOne: {
      filter: { _id: id, user: req.user._id },
      update: { $set: { status, order } },
    },
  }));

  await Task.bulkWrite(bulkOps);

  const updatedTasks = await Task.find({ user: req.user._id }).sort({ status: 1, order: 1 });

  res.status(200).json({ success: true, data: updatedTasks });
});

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask, reorderTasks };
