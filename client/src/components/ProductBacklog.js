// src/components/ProductBacklog.js
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import TaskCard from './TaskCard'; // Keep using your TaskCard component if it helps with task display.

function ProductBacklog() {
  const [tasks, setTasks] = useState([]);
    // Example tasks, fetch these from your state or API in the future
    // { id: 1, name: "Task 1", status: "IN PROGRESS", stage: "DEVELOPMENT" },
    //{ id: 2, name: "Task 2", status: "STARTED", stage: "PLANNING" },
  
  const [loading, setLoading] = useState(false); // Set loading state

  const [error, setError] = useState(null); // Set error state


  const navigate = useNavigate();

  // Retrieve task from the database
  const getTasks = async () => {
    try{
      const response = await getTaskFromDatabase("http://localhost:3001/tasks");
      if (!response.ok) {
        throw new Error('Failed to fetch tasks');
      }
      const data = await response.json();


      // Map the API data to the format required by the component
      const formattedTasks = data.rows.map(tasks => ({
        id: tasks.task_id,
        name: tasks.task_name,
        description: tasks.description,
        priority: tasks.priority_name,
        tag: tasks.tag_name,
        type: tasks.type_name,
        stage: tasks.stage_name,
        status: tasks.status_name,
        storyPoints: tasks.story_point,
        assignee: tasks.display_name,
      })) 

      setTasks(formattedTasks); // Update the tasks state

    } catch (error) {
      setError(error);
    }finally {
      setLoading(false);
    }
  };

  const handleNewTask = () => {
    navigate('/new-task'); // Update the path for adding a new task
  };

  const handleTaskClick = (id) => {
    navigate(`/task-details/${id}`); // Update the path for task details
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
    </div>
  );
}

export default ProductBacklog;