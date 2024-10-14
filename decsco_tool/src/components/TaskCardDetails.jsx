import React, { useState, useEffect, useRef } from 'react';
import Choices from 'choices.js';
import 'choices.js/public/assets/styles/choices.min.css';
import './TaskCardDetails.css';
import TaskHistory from './TaskHistory';

const TaskCardDetails = ({ task, onSave, onDelete, onClose, readOnly, isSprint = false }) => {
  const [editedTask, setEditedTask] = useState(task);
  const [showHistory, setShowHistory] = useState(false);

  const tagsRef = useRef(null); // Reference for the tags select element

  const [availableTags, setAvailableTags] = useState([]);
  const [availablePriorities, setAvailablePriorities] = useState([]);
  const [availableTypes, setAvailableTypes] = useState([]);
  const [availableStages, setAvailableStages] = useState([]);
  const [availableStatuses, setAvailableStatuses] = useState([]);
  const [availableUsers, setAvailableUsers] = useState([]);

  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [previousTime, setPreviousTime] = useState(null);
  const [userToken, SetUserToken] = useState(null);

  const timerRef = useRef(null);
  const startTimeRef = useRef(null);
  // Fetch available task options from the database
  useEffect(() => {
    setElapsedTime(0);
    SetUserToken(JSON.parse(localStorage.getItem('user')).user_token);
    const fetchTags = async () => {
      try {
        // Fetches tag data from database
        const response = await fetch('http://localhost:3001/tasks/tag_lookup');
        if (!response.ok) {
          throw new Error(response.message);
        }

        const jsonData = await response.json();
        if (jsonData.rows) {
          setAvailableTags(jsonData.rows); // Store fetched tags
        }
      } catch (error) {
        console.error('Error fetching tags:', error);
      }
    };
    const fetchPriority = async () => {
      try {
        // Fetches priority data from database
        const response = await fetch('http://localhost:3001/tasks/priority_lookup');
        if (!response.ok) {
          throw new Error(response.message);
        }

        const jsonData = await response.json();
        if (jsonData.rows) {
          setAvailablePriorities(jsonData.rows); // Store fetched priorities
        }
      } catch (error) {
        console.error('Error fetching priorities:', error);
      }
    };
    const fetchType = async () => {
      try {
        // Fetches type data from database
        const response = await fetch('http://localhost:3001/tasks/type_lookup');
        if (!response.ok) {
          throw new Error(response.message);
        }

        const jsonData = await response.json();
        if (jsonData.rows) {
          setAvailableTypes(jsonData.rows); // Store fetched types
        }
      } catch (error) {
        console.error('Error fetching types:', error);
      }
    };
    const fetchStage = async () => {
      try {
        // Fetches stage data from database
        const response = await fetch('http://localhost:3001/tasks/stage_lookup');
        if (!response.ok) {
          throw new Error(response.message);
        }

        const jsonData = await response.json();
        if (jsonData.rows) {
          setAvailableStages(jsonData.rows); // Store fetched stages
        }
      } catch (error) {
        console.error('Error fetching stages:', error);
      }
    };
    const fetchStatus = async () => {
      try {
        // Fetches status data from database
        const response = await fetch('http://localhost:3001/tasks/status_lookup');
        if (!response.ok) {
          throw new Error(response.message);
        }

        const jsonData = await response.json();
        if (jsonData.rows) {
          setAvailableStatuses(jsonData.rows); // Store fetched statuses
        }
      } catch (error) {
        console.error('Error fetching statuses:', error);
      }
    };

    const fetchUser = async () => {
      try {
        // Fetches user data from database
        const response = await fetch('http://localhost:3001/users');
        if (!response.ok) {
          throw new Error(response.message);
        }

        const jsonData = await response.json();
        if (jsonData.rows) {
          setAvailableUsers(jsonData.rows); // Store fetched users
        }
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    };
    fetchTags();
    fetchPriority();
    fetchType();
    fetchStage();
    fetchStatus();
    fetchUser();
  }, []);

  
  useEffect(() => {
    setEditedTask(task);

    if (tagsRef.current && !readOnly) {
      const choices = new Choices(tagsRef.current, {
        removeItemButton: true,
        duplicateItemsAllowed: false,
        searchEnabled: true,
        shouldSort: false,
        placeholderValue: 'Select tags',
        maxItemCount: -1,
      });

      choices.clearStore();

      const choicesList = availableTags.map(tag => ({
        value: tag.tasktag_id,
        label: tag.tag_name,
        selected: task.task_tags.some(tagObj => tagObj.tasktag_id === tag.tasktag_id), // Mark selected if present in task.tags
      }));

      choices.setChoices(choicesList, 'value', 'label', false);

      tagsRef.current.addEventListener('change', function () {
        const selectedTags = choices.getValue(true); // Get the selected tags
        setEditedTask((prevTask) => ({ ...prevTask, task_tags: selectedTags })); // Update the task's tags in state
      });

      return () => {
        choices.destroy();
      };
    }
  }, [task, availableTags, readOnly]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedTask(prevTask => ({ ...prevTask, [name]: value }));
  };

  const handleUserChange = (e) => {
    const userToken = e.target.value; // Get the selected user ID
    const selectedUser = availableUsers.find(user => user.user_id === userToken); // Find the selected user
  
    setEditedTask((prevTask) => ({
      ...prevTask,
      user_token: userToken,
      user_name: selectedUser ? selectedUser.user_name : ''
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveTimer();
    onSave({ ...editedTask,
      id: Date.now(),
      taskpriority_id: parseInt(editedTask.taskpriority_id, 10),
      story_point: parseInt(editedTask.story_point, 10),
      tasktype_id: parseInt(editedTask.tasktype_id, 10),
      taskstage_id: parseInt(editedTask.taskstage_id, 10),
      taskstatus_id: parseInt(editedTask.taskstatus_id, 10),
      task_tags: editedTask.task_tags.map(tag => {
        if (typeof tag === 'object' && tag !== null && tag.tasktag_id !== undefined) {
          return parseInt(tag.tasktag_id, 10);
        }
        if (Number.isInteger(tag)) {
          return tag;
        }
        return null;
      })
    });
  };

  const saveTimer = () => {

  }
  const startTimer = () => {
    if (!isTimerRunning) {
      setIsTimerRunning(true);
      startTimeRef.current = Date.now() - elapsedTime;
      timerRef.current = setInterval(() => {
        setElapsedTime(Date.now() - startTimeRef.current);
      }, 1000);
    }
  };

  const pauseTimer = () => {
    if (isTimerRunning) {
      clearInterval(timerRef.current);
      setIsTimerRunning(false);
      const timeLogged = formatTime(elapsedTime - (previousTime || 0));
      setMessage(`You have successfully logged ${timeLogged} of time spent.`);
      setTimeout(() => setMessage(''), 5000); // Clear message after 5 seconds
    }
  };
  const completeTask = async () => {
    try {
      const response = await fetch(`http://localhost:3001/tasks`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          task_id: task.task_id,
          taskstatus_id: 3
        }),
      });
      if (!response.ok) {
        throw new Error(response.message);
      }

      // Logs changes in task history
      const histEntry = {
        task_id: task.task_id,
        description: "Task completed",
        user_token: JSON.parse(localStorage.getItem('user')).user_token,
        status_id: 3  // HARD-CODED
      }
      const entryResponse = await fetch(`http://localhost:3001/tasks/history?task_id=${updatedTask.task_id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(histEntry)
      });
      if (!entryResponse.ok) {
        throw new Error(entryResponse.message);
      }

      pauseTimer();
      const timeLogged = formatTime(elapsedTime);
      setMessage(`Task completed! Total time logged: ${timeLogged}`);
      setTimeout(() => setMessage(''), 5000); // Clear message after 5 seconds
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const formatTime = (ms) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    return `${hours.toString().padStart(2, '0')}:${(minutes % 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;
  };

  const getPriorityClass = (priorityId) => {
    switch (parseInt(priorityId)) {
      case 1: return 'priority-low';
      case 2: return 'priority-medium';
      case 3: return 'priority-high';
      case 4: return 'priority-urgent';
      default: return '';
    }
  };

  const getStatusClass = (statusId) => {
    switch (parseInt(statusId)) {
      case 1: return 'status-todo';
      case 2: return 'status-inprogress';
      case 3: return 'status-completed';
      default: return '';
    }
  };
  
  // useEffect(() => {
  //   const applyDynamicClasses = (elementId, valueProperty, classPrefix) => {
  //     const element = document.getElementById(elementId);
  //     if (element) {
  //       element.className = '';
  //       element.classList.add(`${classPrefix}-${editedTask[valueProperty].toLowerCase().replace(' ', '')}`);
  //     }
  //   };

  //   applyDynamicClasses('priority', 'priority', 'priority');
  //   applyDynamicClasses('taskStatus', 'taskStatus', 'status');
  //   applyDynamicClasses('personInCharge', 'personInCharge', 'person');
  // }, [editedTask]);

  return (
    <div className="task-card-details-overlay">
      <div className="task-card-details">
        <div className="task-card-header">
          <h1>Task Details</h1>
          <button className="history-button" onClick={() => setShowHistory(true)}>History</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="name">Task Name:</label>
            <input
              type="text"
              id="name"
              name="task_name"
              value={editedTask.task_name}
              onChange={handleChange}
              required
              readOnly={readOnly}
            />
          </div>
  
          <div className="form-field">
            <label htmlFor="tags">Tags:</label>
            {readOnly ? (
              <div>{editedTask.task_tags.map(tag => tag.tag_name).join(', ')}</div>
            ) : (
              <select
                id="tags"
                name="tags"
                ref={tagsRef}
                className="choices-multiple"
                multiple={true}
              >
                {availableTags.map(tag => (
                  <option key={tag.tasktag_id} value={tag.tasktag_id}>{tag.tag_name}</option>
                ))}
              </select>
            )}
          </div>
  
          <div className="form-field">
            <label htmlFor="description">Description:</label>
            <textarea
              id="description"
              name="description"
              value={editedTask.description}
              onChange={handleChange}
              readOnly={readOnly}
            />
          </div>
  
          <div className="form-field">
            <label htmlFor="personInCharge">Person in Charge:</label>
            {readOnly ? (
              <div id="personInCharge" className={`person-${editedTask.user_name ? editedTask.user_name.toLowerCase() : 'none'}`}>
                {editedTask.user_name}
              </div>
            ) : (
              <select
                id="personInCharge"
                name="user_token"
                value={editedTask.user_token}
                onChange={handleUserChange}
                className={`person-${editedTask.user_name ? editedTask.user_name.toLowerCase() : 'none'}`}
              >
                <option value={null}>None</option>
                {availableUsers.map(user => (
                  <option key={user.user_id} value={user.user_id}>{user.user_name}</option>
                ))}
              </select>
            )}
          </div>
  
          <div className="form-field">
            <label htmlFor="priority">Priority:</label>
            {readOnly ? (
              <div id="priority" className={`priority ${getPriorityClass(editedTask.taskpriority_id)}`}>
                {editedTask.priority_name}
              </div>
            ) : (
              <select
                id="priority"
                name="taskpriority_id"
                value={editedTask.taskpriority_id}
                onChange={handleChange}
                className={`priority ${getPriorityClass(editedTask.taskpriority_id)}`}
              >
                {availablePriorities.map(priority => (
                  <option key={priority.taskpriority_id} value={priority.taskpriority_id}>{priority.priority_name}</option>
                ))}
              </select>
            )}
          </div>
  
          <div className="form-field">
            <label htmlFor="storyPoint">Story Point:</label>
            {readOnly ? (
              <div>{editedTask.story_point}</div>
            ) : (
              <>
                <input
                  type="range"
                  id="storyPoint"
                  name="story_point"
                  min="1"
                  max="10"
                  value={editedTask.story_point}
                  onChange={handleChange}
                  className="slider"
                />
                <div className="slider-labels">
                  {[...Array(10)].map((_, i) => (
                    <span key={i}>{i + 1}</span>
                  ))}
                </div>
              </>
            )}
          </div>
  
          <div className="form-field">
            <label>Type of Task:</label>
            {readOnly ? (
              <div>{editedTask.type_name}</div>
            ) : (
              <div className="type-of-task">
                {availableTypes.map((type) => (
                  <label key={type.tasktype_id}>
                    <input
                      type="radio"
                      name="tasktype_id"
                      value={type.tasktype_id}
                      checked={editedTask.tasktype_id === type.tasktype_id.toString()}
                      onChange={handleChange}
                    />{' '}
                    {type.type_name}
                  </label>
                ))}
              </div>
            )}
          </div>
  
          <div className="form-field">
            <label htmlFor="stageOfTask">Stage of Task:</label>
            {readOnly ? (
              <div className={`stage-${editedTask.taskstage_id}`}>
                {editedTask.stage_name}
              </div>
            ) : (
              <select
                id="stageOfTask"
                name="taskstage_id"
                value={editedTask.taskstage_id}
                onChange={handleChange}
                className={`stage-${editedTask.taskstage_id}`}
              >
                {availableStages.map(stage => (
                  <option key={stage.taskstage_id} value={stage.taskstage_id}>{stage.stage_name}</option>
                ))}
              </select>
            )}
          </div>
  
          <div className="form-field">
            <label htmlFor="taskStatus">Task Status:</label>
            {readOnly ? (
              <div id="taskStatus" className={`status ${getStatusClass(editedTask.taskstatus_id)}`}>
                {editedTask.status_name}
              </div>
            ) : (
              <select
                id="taskStatus"
                name="taskstatus_id"
                value={editedTask.taskstatus_id}
                onChange={handleChange}
                className={`status ${getStatusClass(editedTask.taskstatus_id)}`}
              >
                {availableStatuses.map(status => (
                  <option key={status.taskstatus_id} value={status.taskstatus_id}>{status.status_name}</option>
                ))}
              </select>
            )}
          </div>
  
          {isSprint && (
            <div className="form-field">
              <label htmlFor="completionTime">Completion Time:</label>
              <input
                type="text"
                id="completionTime"
                name="completionTime"
                value={formatTime(elapsedTime)}
                readOnly
              />
            </div>
          )}
  
          {isSprint && (
            <div className="timer-controls">
              {!isTimerRunning && editedTask.taskstatus_id !== 3 && (
                <button type="button" onClick={startTimer} className="start-timer">Start Task</button>
              )}
              {isTimerRunning && (
                <button type="button" onClick={pauseTimer} className="pause-timer">Pause Task</button>
              )}
              {editedTask.taskstatus_id !== 3 && (
                <button type="button" onClick={completeTask} className="complete-task">Complete Task</button>
              )}
            </div>
          )}
  
          <div className="form-actions">
            {!readOnly && (
              <>
                <button type="submit" className="save-task">Save Task</button>
                <button type="button" className="delete-task" onClick={() => onDelete(editedTask.task_id)}>Delete Task</button>
              </>
            )}
            <button type="button" className="cancel" onClick={onClose}>
              {readOnly ? 'Close' : 'Cancel'}
            </button>
          </div>
        </form>
      </div>
      {showHistory && (
        <TaskHistory
          task_id={task.task_id}
          onClose={() => setShowHistory(false)}
        />
      )}
    </div>
  );
}

export default TaskCardDetails;