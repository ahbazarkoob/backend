const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5050;

app.use(cors());
app.use(express.json());

let tasks = [];
let currentId = 1;

// ✅ GET all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// ✅ CREATE task
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ message: "Title is required" });
  }

  const newTask = {
    id: currentId++,
    title,
    status: "todo",
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// ✅ UPDATE task status
app.put("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!["todo", "done"].includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }

  const task = tasks.find((t) => t.id === Number(id));

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  task.status = status;
  res.json(task);
});

// ✅ DELETE task
app.delete("/tasks/:id", (req, res) => {
  const { id } = req.params;

  const index = tasks.findIndex((t) => t.id === Number(id));

  if (index === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  tasks.splice(index, 1);
  res.json({ message: "Task deleted" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
