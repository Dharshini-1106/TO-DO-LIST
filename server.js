const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "views")));
app.use(express.static(path.join(__dirname, "public")));

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/todoDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB Connection Error:", err));

// Task Schema
const taskSchema = new mongoose.Schema({
  task: String,
  date: String,
  priority: String,
  status: String
});

const Task = mongoose.model("Task", taskSchema);

// Routes

// Get all tasks (priority auto-sorting: High > Medium > Low, then by date)
app.get("/tasks", async (req, res) => {
  const priorityOrder = { High: 1, Medium: 2, Low: 3 };
  const tasks = await Task.find().lean();
  tasks.sort((a, b) => {
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    return new Date(a.date) - new Date(b.date);
  });
  res.json(tasks);
});

// Smart Reminder: Get tasks due today or overdue and still pending
app.get("/tasks/reminder", async (req, res) => {
  const today = new Date().toISOString().slice(0, 10);
  const tasks = await Task.find({
    status: "Pending",
    date: { $lte: today }
  }).lean();
  res.json(tasks);
});

// Add new task
app.post("/tasks", async (req, res) => {
  try {
    const newTask = new Task(req.body);
    await newTask.save();
    res.json({ message: "Task added" });
  } catch (err) {
    console.error("Error adding task:", err);
    res.status(400).json({ error: err.message });
  }
});

// Get task by ID
app.get("/tasks/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  res.json(task);
});

// Update task
app.put("/tasks/:id", async (req, res) => {
  await Task.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Task updated" });
});

// Delete task
app.delete("/tasks/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
});

// Start server
app.listen(3000, () => console.log("🚀 Server running at http://localhost:3000"));