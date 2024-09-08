// src/components/ProductBacklog.js
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import TaskCard from './TaskCard'; // Keep using your TaskCard component if it helps with task display.

function ProductBacklog() {
  const [tasks, setTasks] = useState([
    // Example tasks, fetch these from your state or API in the future
    { id: 1, name: "Task 1", status: "IN PROGRESS", stage: "DEVELOPMENT" },
    { id: 2, name: "Task 2", status: "STARTED", stage: "PLANNING" },
  ]);

  // initialize empty string to store the description of new task
  const [description, setDescription] = useState("")

  const navigate = useNavigate();

  const handleNewTask = () => {
    navigate('/new-task'); // Update the path for adding a new task
  };

  const handleTaskClick = (id) => {
    navigate(`/task-details/${id}`); // Update the path for task details
  };

  const fetchForm = async (e) => {
    e.preventDefault();
    try {
      const body = {description};
      const response = await fetch("http://localhost:3001/tasks", {
        method: 'POST',
        headers: {'Content-Type': 'applications/json'},
        body: JSON.stringify(body)
      });
      if (response.ok) {
        const newTask = await response.json();
        setTasks({...tasks, newTask});
        setDescription("");
      } else {
        console.error("Failed to add task");
      }
    } catch (err) {
      console.error(err.message);}
    };

  return (
    <div className="content">
      <header>
        <h1>Product Backlog</h1>
        <button className="new-task" onClick={handleNewTask}>
          + New Task
        </button>
      </header>
      <section className="task-board">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onClick={() => handleTaskClick(task.id)}
            />
          ))
        ) : (
          <p>No tasks available. Add a new task to get started!</p>
        )}
      </section>
    <section className = "new-task-form">
      <form fetchForm = {fetchForm}>
        <input
          type="text"
          placeholder="Task description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </form>
    </section>
    </div>
  );
}

export default ProductBacklog;