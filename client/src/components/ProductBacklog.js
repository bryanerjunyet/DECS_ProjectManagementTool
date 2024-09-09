// src/components/ProductBacklog.js
import React, { useEffect, useState } from 'react';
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
      const formattedTasks = data.rows.map(task => ({
        id: task.task_id,
        name: task.task_name,
        description: task.description,
        priority: task.priority_name,
        tag: task.tag_name,
        type: task.type_name,
        stage: task.stage_name,
        status: task.status_name,
        storyPoints: task.story_point,
        assignee: task.display_name,
      })) 

      setTasks(formattedTasks); // Update the tasks state

    } catch (error) {
      setError(error);
    }finally {
      setLoading(false);
    }
  };

  // Fetch tasks when the component mounts
  useEffect(() => {
    setLoading(true);
    getTasks();
  } , []); 

  const handleNewTask = () => {
    navigate('/new-task'); // Update the path for adding a new task
  };

  const handleTaskClick = (id) => {
    navigate(`/task-details/${id}`); // Update the path for task details
  };

  // Render the tasks based on the state of the data fetching process
  const renderTasks = () => {
    if (loading) {
      return <p>Loading tasks...</p>;
    }

    if (error) {
      return <p>Failed to load tasks: {error.message}</p>;
    }

    if (tasks.length === 0) {
      return <p>No tasks available. Add a new task to get started!</p>;
    }

    return tasks.map((task) => (
      <TaskCard key={task.id} task={task} onClick={() => handleTaskClick(task.id)} 
        priority={task.priority}
        stage={task.stage}
        assignee={task.assignee}
        storyPoints={task.storyPoints}
        tags={task.tag}
        status={task.status}
        description={task.description}/>
    ));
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