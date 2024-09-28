import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './SprintModal.css';

const SprintModal = ({ sprint, onSave, onClose, isEditing = false }) => {
  const [sprintName, setSprintName] = useState('');
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const navigate = useNavigate();

  useEffect(() => {
    if (isEditing && sprint) {
      setSprintName(sprint.name);
      setStartDate(new Date(sprint.startDate));
      setEndDate(new Date(sprint.endDate));
    }
  }, [isEditing, sprint]);

  const handleSave = async () => {
    const updatedSprint = {
      ...(isEditing ? sprint : { id: Date.now().toString() }),
      name: sprintName,
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
      status: isEditing ? sprint.status : 'Not started',
      tasks: isEditing ? sprint.tasks : []
    };

    try {
      if (isEditing) {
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

        onSave(updatedSprint);
        onClose();
      } else {
        const response = await fetch(`/api/sprints`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            start_date: updatedSprint.startDate,
            end_date: updatedSprint.endDate,
        }),
      });

        if (!response.ok) {
          throw new Error('Failed to create sprint');
      }

        const newSprint = await response.json();
        onSave(newSprint);
        onClose();
        navigate(`/sprint/${newSprint.id}/backlog`);
    }
  } catch (error) {
    console.error('Error:', error);
    // display an error message to the user
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{isEditing ? 'Edit Sprint' : 'Create Sprint'}</h2>
        <input
          type="text"
          className="sprint-name"
          placeholder="Enter Sprint Name"
          value={sprintName}
          onChange={(e) => setSprintName(e.target.value)}
        />
        <div className="date-picker-container">
          <label>Start Date:</label>
          <DatePicker selected={startDate} onChange={(date) => setStartDate(date)} />
        </div>
        <div className="date-picker-container">
          <label>End Date:</label>
          <DatePicker selected={endDate} onChange={(date) => setEndDate(date)} />
        </div>
        <div className="modal-actions">
          <button onClick={handleSave}>{isEditing ? 'Update Sprint' : 'Save Sprint'}</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default SprintModal;