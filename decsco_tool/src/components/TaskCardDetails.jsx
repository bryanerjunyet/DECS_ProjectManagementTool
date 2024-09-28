import React, { useState, useEffect, useRef } from 'react';
import Choices from 'choices.js';
import 'choices.js/public/assets/styles/choices.min.css';
import './TaskCardDetails.css';

const TaskCardDetails = ({ task, onSave, onDelete, onClose }) => {
  const [editedTask, setEditedTask] = useState(task);
  const tagsRef = useRef(null); // Reference for the tags select element

  const [availableTags, setAvailableTags] = useState([]);
  const [availablePriorities, setAvailablePriorities] = useState([]);
  const [availableTypes, setAvailableTypes] = useState([]);
  const [availableStages, setAvailableStages] = useState([]);
  const [availableStatuses, setAvailableStatuses] = useState([]);
  const [availableUsers, setAvailableUsers] = useState([]);
  // Fetch available task options from the database
  useEffect(() => {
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

    if (tagsRef.current) {
      // Define all available tags
      // const allTags = [
      //   { value: 'Frontend', label: 'FRONTEND' },
      //   { value: 'UI/UX', label: 'UI/UX' },
      //   { value: 'Backend', label: 'BACKEND' },
      //   { value: 'Database', label: 'DATABASE' },
      //   { value: 'Testing', label: 'TESTING' },
      //   { value: 'API', label: 'API' },
      // ];

      // Initialize Choices.js on the select element
      const choices = new Choices(tagsRef.current, {
        removeItemButton: true, // Allows removing tags
        duplicateItemsAllowed: false, // No duplicate tags
        searchEnabled: true, // Enable searching for tags
        shouldSort: false, // Do not sort tags
        placeholderValue: 'Select tags', // Placeholder for the dropdown
        maxItemCount: -1, // Allow selecting unlimited tags
      });

      // Pre-select the tags and make all available tags selectable
      choices.clearStore(); // Clear any previous selections

      const choicesList = availableTags.map(tag => ({
        value: tag.tasktag_id,
        label: tag.tag_name,
        selected: task.task_tags.some(tagObj => tagObj.tasktag_id === tag.tasktag_id), // Mark selected if present in task.tags
      }));

      // Set choices in Choices.js (both selected and unselected)
      choices.setChoices(choicesList, 'value', 'label', false);

      // Update the React state when tags change in Choices.js
      tagsRef.current.addEventListener('change', function () {
        const selectedTags = choices.getValue(true); // Get the selected tags
        setEditedTask((prevTask) => ({ ...prevTask, task_tags: selectedTags })); // Update the task's tags in state
      });


      // Cleanup on component unmount
      return () => {
        choices.destroy();
      };
    }
  }, [task, availableTags]);

  // Handle changes for other fields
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

  // Handle the form submission and save task
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(editedTask);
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

  // Dynamic class changes for priority, task status, and person in charge
  // useEffect(() => {
  //   const prioritySelect = document.getElementById('priority');
  //   const statusSelect = document.getElementById('taskStatus');
  //   const personSelect = document.getElementById('personInCharge');

  //   // Apply class for priority based on selection
  //   if (prioritySelect) {
  //     prioritySelect.addEventListener('change', () => {
  //       prioritySelect.className = ''; // Reset class
  //       prioritySelect.classList.add(`priority-${prioritySelect.value.toLowerCase()}`);
  //     });
  //     prioritySelect.dispatchEvent(new Event('change')); // Trigger initial styling
  //   }

  //   // Apply class for task status based on selection
  //   if (statusSelect) {
  //     statusSelect.addEventListener('change', () => {
  //       statusSelect.className = ''; // Reset class
  //       statusSelect.classList.add(`status-${statusSelect.value.toLowerCase().replace(' ', '')}`);
  //     });
  //     statusSelect.dispatchEvent(new Event('change')); // Trigger initial styling
  //   }

  //   // Apply class for person in charge based on selection
  //   if (personSelect) {
  //     personSelect.addEventListener('change', () => {
  //       personSelect.className = ''; // Reset class
  //       personSelect.classList.add(`person-${personSelect.value.toLowerCase()}`);
  //     });
  //     personSelect.dispatchEvent(new Event('change')); // Trigger initial styling
  //   }
  // }, []);

  return (
    <div className="task-card-details-overlay">
      <div className="task-card-details">
        <h1>Task Details</h1>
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
            />
          </div>

          <div className="form-field">
            <label htmlFor="tags">Tags:</label>
            <select
              id="tags"
              name="tags"
              ref={tagsRef}
              className="choices-multiple"
              multiple={true} // Set this to true to allow multiple selections
            >
              {availableTags.map(tag => (
                <option key={tag.tasktag_id} value={tag.tasktag_id}>{tag.tag_name}</option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="description">Description:</label>
            <textarea
              id="description"
              name="description"
              value={editedTask.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="personInCharge">Person in Charge:</label>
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
          </div>

          <div className="form-field">
            <label htmlFor="priority">Priority:</label>
            <select
              id="priority"
              name="taskpriority_id"
              value={editedTask.taskpriority_id}
              onChange={handleChange}
              className={`priority-${editedTask.taskpriority_id}`}
            >
              {availablePriorities.map(priority => (
                <option key={priority.taskpriority_id} value={priority.taskpriority_id}>{priority.priority_name}</option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="storyPoint">Story Point:</label>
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
          </div>

          <div className="form-field">
            <label>Type of Task:</label>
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
          </div>

          <div className="form-field">
            <label htmlFor="stageOfTask">Stage of Task:</label>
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
          </div>

          <div className="form-field">
            <label htmlFor="taskStatus">Task Status:</label>
            <select
              id="taskStatus"
              name="taskstatus_id"
              value={editedTask.taskstatus_id}
              onChange={handleChange}
              className={`status-${editedTask.taskstatus_id}`}
            >
              {availableStatuses.map(status => (
                <option key={status.taskstatus_id} value={status.taskstatus_id}>{status.status_name}</option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="save-task">Save Task</button>
            <button type="button" className="delete-task" onClick={() => onDelete(editedTask.task_id)}>Delete Task</button>
            <button type="button" className="cancel" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskCardDetails;


