
const express = require('express');

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware to read JSON request bodies
app.use(express.json());

// Temporary storage for our tasks
let tasks = [
  { id: 1, title: 'Learn Node.js', completed: false },
  { id: 2, title: 'Learn Docker', completed: false }
];

// 1. GET all tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// 2. GET a single task
app.get('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  res.json(task);
});

// 3. CREATE a new task
app.post('/tasks', (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ message: 'A valid title is required' });
  }

  const newTask = {
    id: tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
    title: title.trim(),
    completed: false
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

// 4. DELETE a task
app.delete('/tasks/:id', (req, res) => {
  const taskId = Number(req.params.id);

  const taskIndex = tasks.findIndex(t => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({ message: 'Task not found' });
  }

  const deletedTask = tasks.splice(taskIndex, 1);

  res.json({
    message: 'Task deleted successfully',
    task: deletedTask[0]
  });
});

// Start the server
if (require.main === module) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Task Manager API running on port ${PORT}`);
  });
}

module.exports = app;
