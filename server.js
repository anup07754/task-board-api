const express = require("express");

const app = express();
const port = 3000;

// tasks list
let tasks = [
  { id: 1, title: "Design login page", status: "done", assignee: "Sita" },
  { id: 2, title: "Build tasks API", status: "in-progress", assignee: "Ram" },
  { id: 3, title: "Write Postman tests", status: "todo", assignee: "Gita" },
];

let nextId = 4;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Task API is running" });
});

// get all tasks
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// get one task
app.get("/api/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);
  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    res.status(404).json({
      message: `Task with ID: ${taskId} not found`,
    });
  } else {
    res.json(task);
  }
});

// create a new task
app.post("/api/tasks", (req, res) => {
  const title = req.body.title ? req.body.title.trim() : "";
  const assignee = req.body.assignee ? req.body.assignee.trim() : "";

  if (!title || !assignee) {
    return res.status(400).json({
      message: "Title and assignee are required",
    });
  }

  const task = {
    id: nextId++,
    title: title,
    status: "todo",
    assignee: assignee,
  };

  tasks.push(task);
  res.status(201).json(task);
});

// delete a task
app.delete("/api/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);
  const index = tasks.findIndex((t) => t.id === taskId);

  if (index === -1) {
    return res.status(404).json({
      message: `Task with ID: ${taskId} not found`,
    });
  }

  const deletedTask = tasks.splice(index, 1)[0];
  res.json({
    message: "Task deleted successfully",
    task: deletedTask,
  });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
}); 