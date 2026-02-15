import express from "express";
import Task from "../model/taskmodel.js";
import asyncHandler from "express-async-handler";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all tasks for logged-in user
router.get("/", protect, asyncHandler(async (req, res) => {
  const tasks = await Task.find({ user: req.user._id });
  res.json(tasks);
}));

// Get task by ID
router.get("/:id", protect, asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (task && task.user.toString() === req.user._id.toString()) {
    res.json(task);
  } else {
    res.status(404).json({ message: "Task not found" });
  }
}));

// Create new task
router.post("/", protect, asyncHandler(async (req, res) => {
  const { title, description } = req.body;
  if (!title || !description) {
    res.status(400);
    throw new Error("Title and description required");
  }

  const task = await Task.create({
    title,
    description,
    user: req.user._id,
  });

  res.status(201).json({ message: "Task created successfully", task });
}));

// Update task
router.put("/:id", protect, asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task && task.user.toString() === req.user._id.toString()) {
    task.title = req.body.title || task.title;
    task.description = req.body.description || task.description;
    task.important = req.body.important !== undefined ? req.body.important : task.important;
    task.completed = req.body.completed !== undefined ? req.body.completed : task.completed;

    const updatedTask = await task.save();
    res.json({ message: "Task updated successfully", updatedTask });
  } else {
    res.status(404).json({ message: "Task not found or not authorized" });
  }
}));

// Delete task
router.delete("/:id", protect, asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task && task.user.toString() === req.user._id.toString()) {
    await task.deleteOne();
    res.json({ message: "Task removed successfully" });
  } else {
    res.status(404).json({ message: "Task not found or not authorized" });
  }
}));

export default router;
