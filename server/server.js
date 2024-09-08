const express = require("express");
const cors = require("cors");
const db_pool = require("./database"); 
const { body, validationResult } = require('express-validator');
const { insertQuery } = require("./query-builders");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Temporary in-memory storage for tasks (can be replaced with database later)
let tasks = [];

// Get all tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// Get a task by ID
app.get('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const task = tasks.find((task) => task.id === taskId);
  if (task) {
    res.json(task);
  } else {
    res.status(404).json({ message: 'Task not found' });
  }
});

// Add a new task
app.post("/tasks",
  // Data validation
  body('task_name').isString().withMessage('Task Name must be a string').notEmpty().withMessage('Task Name is required'),
  body('description').optional().isString().withMessage('Description must be a string'),
  body('member_id').optional().isInt().withMessage('Member ID must be an integer'),
  body('story_point').isInt().withMessage('Story Point must be an integer'),
  body('taskpriority_id').isInt().withMessage('Task Priority ID must be an integer'),
  body('tasktype_id').isInt().withMessage('Task Type ID must be an integer'),
  body('taskstage_id').isInt().withMessage('Task Stage ID must be an integer'),
  body('taskstatus_id').isInt().withMessage('Task Status ID must be an integer'),
  async(req, res) => {
    // Responds with validation error messages
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // Attempts to send SQL query to database
    try {
      const { 
        task_name,
        description = undefined,
        member_id = undefined,
        story_point,
        taskpriority_id,
        tasktype_id,
        taskstage_id,
        taskstatus_id
      } = req.body;

      const newTask = { 
        task_name,
        description,
        member_id: member_id == undefined ? undefined : parseInt(member_id, 10),
        story_point: parseInt(story_point, 10),
        taskpriority_id: parseInt(taskpriority_id, 10),
        tasktype_id: parseInt(tasktype_id, 10),
        taskstage_id: parseInt(taskstage_id, 10),
        taskstatus_id: parseInt(taskstatus_id, 10)
      };

      // Builds query and sends to database
      const { query, values } = insertQuery("Task", newTask);
      const response = await db_pool.query(query, values);

      res.status(201).json(response);
    } catch (err) {
      console.error(err.message);
      res.status(500).json(err.message);
    };
  }
);

// Update an existing task
app.put('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const taskIndex = tasks.findIndex((task) => task.id === taskId);
  
    if (taskIndex !== -1) {
      tasks[taskIndex] = { id: taskId, ...req.body };
      res.json(tasks[taskIndex]);
    } else {
      res.status(404).json({ message: 'Task not found' });
    }
  });
  
// Delete a task (optional)
app.delete('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const taskIndex = tasks.findIndex((task) => task.id === taskId);
  
    if (taskIndex !== -1) {
      tasks.splice(taskIndex, 1);
      res.status(204).end();
    } else {
      res.status(404).json({ message: 'Task not found' });
    }
  });
  
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });