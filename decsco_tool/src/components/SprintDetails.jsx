import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import TaskCardView from './TaskCardView';
import SprintModal from './SprintModal';
import TaskCardDetails from './TaskCardDetails';
import './SprintDetails.css';

const SprintDetails = ({ onClose, onUpdate }) => {
  const {sprint_id} = useParams();
  const [isEditing, setIsEditing] = useState(false);
  const [currentSprint, setCurrentSprint] = useState(sprint);
  const [selectedTask, setSelectedTask] = useState(null);

  useEffect(() => {
    // Fetch sprint data when component mounts
    const fetchSprint = async () => {
      const response = await fetch(`/api/sprints?sprint_id=${sprint_id}`);
      const data = await response.json();
      setCurrentSprint(data);
    };

    fetchSprint();}, [sprint_id]);

  useEffect(() => {
    // Fetch sprint data when component mounts
    const fetchSprint = async () => {
      const response = await fetch(`/api/sprints?sprint_id=${sprint_id}`);
      const data = await response.json();
      setCurrentSprint(data);
    };

    fetchSprint();}, [sprint_id]);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSave = async (updatedSprint) => {
    try{
      const response = await fetch(`/api/sprints`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sprint_id: updatedSprint.id,
          start_date: updatedSprint.startDate,
          end_date: updatedSprint.endDate,
          status_id: updatedSprint.status,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to update sprint');
    }
    const data = await response.json();

    // Update the current sprint state with the updated data
    setCurrentSprint(data);

    // Call the parent component's onUpdate method to update the sprint list
    onUpdate(data);

    // Close the modal
    setIsEditing(false);
  } catch (error) {
    console.error('Error updating sprint:', error);
  }
};

  const handleCancel = () => {
    setIsEditing(false);
  };
  if (!currentSprint) {
    return <div>Loading...</div>;
  }
  const isSprintEditable = currentSprint.status !== 'Active' && currentSprint.status !== 'Completed';

  const handleTaskClick = (task) => {
    setSelectedTask(task);
  };

  const handleTaskClose = () => {
    setSelectedTask(null);
  };

  const handleTaskSave = (updatedTask) => {
    const updatedTasks = currentSprint.tasks.map(task => 
      task.id === updatedTask.id ? updatedTask : task
    );
    const updatedSprint = { ...currentSprint, tasks: updatedTasks };
    setCurrentSprint(updatedSprint);
    onUpdate(updatedSprint);
    setSelectedTask(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return '#489848'; // Green
      case 'Active':
        return '#e3c93a'; // Yellow (using orange for better visibility)
      default:
        return '#348fb9'; // Black for any other status
    }
  };

  const StatusBadge = ({ status }) => (
    <span style={{
      backgroundColor: getStatusColor(status),
      color: 'white',
      padding: '4px 8px',
      borderRadius: '4px',
      fontWeight: 'bold',
      display: 'inline-block',
      marginLeft: '10px'
    }}>
      {status}
    </span>
  );

  return (
    <div className="modal-overlay">
      <div className="modal-content sprint-details-modal">
        <h2>{currentSprint.name}</h2>
        <p>Start Date: {currentSprint.startDate}</p>
        <p>End Date: {currentSprint.endDate}</p>
        <p>Status: <StatusBadge status={currentSprint.status} /></p>
        {isSprintEditable && (
          <button className="edit-sprint-button" onClick={handleEditClick}>Edit Sprint</button>
        )}
        <h3 className="tasks-heading">Tasks</h3>
        <div className="task-grid">
          {currentSprint.tasks && currentSprint.tasks.map(task => (
            <div key={task.id} onClick={() => handleTaskClick(task)}>
              <TaskCardView task={task} />
            </div>
          ))}
        </div>
        <div className="modal-actions">
          {isSprintEditable && (
            <Link to={`/sprint/${currentSprint.id}/backlog`} className="edit-sprint-link">
              Edit Backlog
            </Link>
          )}
          <button onClick={onClose}>Close</button>
        </div>
      </div>
      {isEditing && isSprintEditable && (
        <SprintModal
          sprint={currentSprint}
          onSave={handleSave}
          onClose={handleCancel}
          isEditing={true}
        />
      )}
      {selectedTask && (
        <TaskCardDetails
          task={selectedTask}
          onSave={handleTaskSave}
          onClose={handleTaskClose}
          readOnly={true}
        />
      )}
    </div>
  );
};

export default SprintDetails;