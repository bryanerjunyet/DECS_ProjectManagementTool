const express = require("express");
const cors = require("cors");
const db_pool = require("./database"); 
const { query, body, validationResult } = require('express-validator');
const { insertQuery, searchQuery } = require("./query-builders");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

/*
Get all tasks or tasks based on provided URL search queries (for now it can only search for exact values)
- Leave the queries empty to get all tasks
- Fields that do not exist in the table will be ignored

--- Example usage for search parameters ---
Query sent in fetch request:
  {
    "task_id": 5,
    "task_name": "Search Query"
  }
- This will search for a task with task_id 5 and a task_name of "Search Query"
*/
app.get('/tasks',
  // Data validation
  query('task_id').optional().isInt().withMessage('Task ID must be an integer'),
  query('task_name').optional().isString().withMessage('Task Name must be a string'),
  query('description').optional().isString().withMessage('Description must be a string'),
  query('member_id').optional().isInt().withMessage('Member ID must be an integer'),
  query('story_point').optional().isInt().withMessage('Story Point must be an integer'),
  query('taskpriority_id').optional().isInt().withMessage('Task Priority ID must be an integer'),
  query('tasktype_id').optional().isInt().withMessage('Task Type ID must be an integer'),
  query('taskstage_id').optional().isInt().withMessage('Task Stage ID must be an integer'),
  query('taskstatus_id').optional().isInt().withMessage('Task Status ID must be an integer'),
  async(req, res) => {
    // Responds with validation error messages
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    // Attempts to send SQL query to database
    try {
      const { 
        task_id = undefined,
        task_name = undefined,
        description = undefined,
        member_id = undefined,
        story_point = undefined,
        taskpriority_id = undefined,
        tasktype_id = undefined,
        taskstage_id = undefined,
        taskstatus_id = undefined
      } = req.query;

      const tasks = { 
        task_id: task_id == undefined ? undefined : parseInt(task_id, 10),
        task_name,
        description,
        member_id: member_id == undefined ? undefined : parseInt(member_id, 10),
        story_point: story_point == undefined ? undefined : parseInt(story_point, 10),
        taskpriority_id: taskpriority_id == undefined ? undefined : parseInt(taskpriority_id, 10),
        tasktype_id: tasktype_id == undefined ? undefined : parseInt(tasktype_id, 10),
        taskstage_id: taskstage_id == undefined ? undefined : parseInt(taskstage_id, 10),
        taskstatus_id: taskstatus_id == undefined ? undefined : parseInt(taskstatus_id, 10)
      };

      console.log(tasks)

      // Builds query and sends to database
      const { query, values } = searchQuery("Task", tasks);
      const response = await db_pool.query(query, values);

      if (response.rows.length === 0) {
        res.status(204).json(response);
      } else {
        res.status(200).json(response);
      }
    } catch (err) {
      console.error(err.message);
      res.status(500).json(err.message);
    };
  }
);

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