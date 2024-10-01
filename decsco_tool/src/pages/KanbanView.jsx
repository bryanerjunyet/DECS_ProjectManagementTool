import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import TaskCardView from '../components/TaskCardView';
import TaskCardDetails from '../components/TaskCardDetails';
import './KanbanView.css';

const KanbanView = () => {
  const { sprintId } = useParams();
  const [sprint, setSprint] = useState(null);

  const [selectedTask, setSelectedTask] = useState(null);
  const [showTaskDetails, setShowTaskDetails] = useState(false);

  const [todoTasks, setTodoTasks] = useState([]);
  const [progressTasks, setProgressTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);

  useEffect(() => {
    fetchAll();
    fetchSprint();
  }, [sprintId]);
  
  const fetchAll = async () => {
    fetchTodoTasks();
    fetchProgressTasks();
    fetchCompletedTasks();
  }
  const fetchSprint = async () => {
    try {
      // Retrieve sprint details from database
      const response = await fetch(`http://localhost:3001/sprints?sprint_id=${sprintId}`, {
        method: 'GET'
      });

      if (!response.ok) {
        throw new Error(response.message);
      }
      const jsonData = await response.json();

      const storedSprint = jsonData.rows[0];

      setSprint(storedSprint);
    } catch (err) {
      console.error('Error fetching sprint:', err);
    }
  }
  const fetchTodoTasks = async () => {
    try {
      // Retrieve ToDo tasks from database
      const response = await fetch(`http://localhost:3001/sprints/tasks?sprint_id=${sprintId}&taskstatus_id=1`, {
        method: 'GET'
      });

      // Sets ToDo tasks to empty if there are no ToDo tasks
      if (response.status === 204) {
        setTodoTasks([]);
      } else if (!response.ok) {
        throw new Error(response.message);
      } else {
        const jsonData = await response.json();
        const storedTasks = jsonData.rows;
        setTodoTasks(storedTasks);
      }
    } catch (err) {
      console.error('Error fetching todo tasks:', err);
    }
  }

  const fetchProgressTasks = async () => {
    try {
      // Retrieve In-progress tasks from database
      const response = await fetch(`http://localhost:3001/sprints/tasks?sprint_id=${sprintId}&taskstatus_id=2`, {
        method: 'GET'
      });

      // Sets In-progress tasks to empty if there are no In-progress tasks
      if (response.status === 204) {
        setProgressTasks([]);
      } else if (!response.ok) {
        throw new Error(response.message);
      } else {
        const jsonData = await response.json();
        const storedTasks = jsonData.rows;
        setProgressTasks(storedTasks);
      }
    } catch (err) {
      console.error('Error fetching in-progress tasks:', err);
    }
  }

  const fetchCompletedTasks = async () => {
    try {
      // Retrieve completed tasks from database
      const response = await fetch(`http://localhost:3001/sprints/tasks?sprint_id=${sprintId}&taskstatus_id=3`, {
        method: 'GET'
      });

      // Sets completed tasks to empty if there are no completed tasks
      if (response.status === 204) {
        setCompletedTasks([]);
      } else if (!response.ok) {
        throw new Error(response.message);
      } else {
        const jsonData = await response.json();
        const storedTasks = jsonData.rows;
        setCompletedTasks(storedTasks);
      }
    } catch (err) {
      console.error('Error fetching completed tasks:', err);
    }
  }

  const handleDragStart = (e, task) => {
    e.dataTransfer.setData('application/json', JSON.stringify(task));
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    e.currentTarget.classList.add('dragged-over');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('dragged-over');
  };

  const handleTodoDrop = async (e) => {
    const droppedTask = JSON.parse(e.dataTransfer.getData('application/json'));

    if (!todoTasks.some(task => task['task_id'] === droppedTask.task_id)) {
      try {
        const response = await fetch(`http://localhost:3001/tasks`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          }, 
          body: JSON.stringify({
            task_id: droppedTask.task_id,
            taskstatus_id: 1
          }),
        });
        if (!response.ok) {
          throw new Error(response.message);
        }
        fetchAll()
      } catch (err) {
        console.error('Failed to assign task as todo:', err);
      }
    }
  }

  const handleProgressDrop = async (e) => {
    const droppedTask = JSON.parse(e.dataTransfer.getData('application/json'));

    if (!progressTasks.some(task => task['task_id'] === droppedTask.task_id)) {
      try {
        const response = await fetch(`http://localhost:3001/tasks`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          }, 
          body: JSON.stringify({
            task_id: droppedTask.task_id,
            taskstatus_id: 2
          }),
        });
        if (!response.ok) {
          throw new Error(response.message);
        }
        fetchAll()
      } catch (err) {
        console.error('Failed to assign task as in-progress:', err);
      }
    }
  }

  const handleDoneDrop = async (e) => {
    const droppedTask = JSON.parse(e.dataTransfer.getData('application/json'));

    if (!completedTasks.some(task => task['task_id'] === droppedTask.task_id)) {
      try {
        const response = await fetch(`http://localhost:3001/tasks`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          }, 
          body: JSON.stringify({
            task_id: droppedTask.task_id,
            taskstatus_id: 3
          }),
        });
        if (!response.ok) {
          throw new Error(response.message);
        }
        fetchAll()
      } catch (err) {
        console.error('Failed to assign task as done:', err);
      }
    }
  }

  const handleStartSprint = async () => {
    try {
      const response = await fetch(`http://localhost:3001/sprints`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        }, 
        body: JSON.stringify({
          sprint_id: sprint.sprint_id,
          sprintstatus_id: 2
        }),
      });
      if (!response.ok) {
        throw new Error(response.message);
      }
      fetchSprint()
    } catch (err) {
      console.error('Failed to activate sprint:', err);
    }
  };

  const handleEndSprint = async () => {
    try {
      const response = await fetch(`http://localhost:3001/sprints`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        }, 
        body: JSON.stringify({
          sprint_id: sprint.sprint_id,
          sprintstatus_id: 3
        }),
      });
      if (!response.ok) {
        throw new Error(response.message);
      }
      fetchSprint()
    } catch (err) {
      console.error('Failed to end sprint:', err);
    }
  };

  const handleTaskClick = (task) => {
    setSelectedTask(task);
    setShowTaskDetails(true);
  };

  //!!! Replace with database integration !!!
  const handleSaveTask = (editedTask) => {
    const updatedTasks = Object.keys(tasks).reduce((acc, column) => {
      acc[column] = tasks[column].map(task =>
        task.id === editedTask.id ? editedTask : task
      );
      return acc;
    }, {});

    setTasks(updatedTasks);
    updateTaskInStorage(editedTask);
    setShowTaskDetails(false);
    setSelectedTask(null);
  };

  const handleCloseTaskDetails = () => {
    setShowTaskDetails(false);
    setSelectedTask(null);
  };

  if (!sprint) {
    return <div>Loading...</div>;
  }

  return (
    <div className="kanban-view">
      <header className="page-header">
        <h1>Kanban View: {sprint.sprint_name}</h1>
        <div className="sprint-controls">
          {sprint.sprintstatus_id === 1 && (
            <button onClick={handleStartSprint} className="start-sprint">Start Sprint</button>
          )}
          {sprint.sprintstatus_id === 2 && (
            <button onClick={handleEndSprint} className="end-sprint">End Sprint</button>
          )}
        </div>
      </header>
      <div className="sprint-info">
        <div>Start Date: {sprint.display_start_date}</div>
        <div>End Date: {sprint.display_end_date}</div>
        <div className={`sprint-status status-${sprint.status_name.toLowerCase().replace(' ', '-')}`}>
          Status: {sprint.status_name}
        </div>
      </div>
      <div className="kanban-container">
        <div className="kanban-column" onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={(e) => handleTodoDrop(e)}>
          <h3 className="kanban-column-title todo">To-Do</h3>
          <div className="task-list">
            {todoTasks.map((task) => (
              <div
                key={task.task_id}
                draggable
                onDragStart={(e) => handleDragStart(e, task)}
                onClick={() => handleTaskClick(task)}
              >
                <TaskCardView task={task} />
              </div>
            ))}
          </div>
        </div>

        <div className="kanban-column" onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={(e) => handleProgressDrop(e)}>
          <h3 className="kanban-column-title inProgress">In-Progress</h3>
          <div className="task-list">
            {progressTasks.map((task) => (
              <div
                key={task.task_id}
                draggable
                onDragStart={(e) => handleDragStart(e, task)}
                onClick={() => handleTaskClick(task)}
              >
                <TaskCardView task={task} />
              </div>
            ))}
          </div>
        </div>

        <div className="kanban-column" onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={(e) => handleDoneDrop(e)}>
          <h3 className="kanban-column-title done">Done</h3>
          <div className="task-list">
            {completedTasks.map((task) => (
              <div
                key={task.task_id}
                draggable
                onDragStart={(e) => handleDragStart(e, task)}
                onClick={() => handleTaskClick(task)}
              >
                <TaskCardView task={task} />
              </div>
            ))}
          </div>
        </div>
      </div>
      {showTaskDetails && selectedTask && (
        <TaskCardDetails
          task={selectedTask}
          onSave={handleSaveTask}
          onClose={handleCloseTaskDetails}
        />
      )}
    </div>
  );
};

export default KanbanView;