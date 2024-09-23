import React, { useState, useEffect } from 'react';
import SprintModal from '../components/SprintModal';  // Importing SprintModal component
import './SprintBoard.css';

const SprintBoard = () => {
  const [sprints, setSprints] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showSprintDetails, setShowSprintDetails] = useState(false);
  const [selectedSprint, setSelectedSprint] = useState(null);

  // Fetch stored sprints from localStorage when component mounts
  useEffect(() => {
    const storedSprints = JSON.parse(localStorage.getItem('sprints')) || [];
    setSprints(storedSprints);
  }, []);

  // Update localStorage whenever sprints are modified
  const updateLocalStorage = (updatedSprints) => {
    localStorage.setItem('sprints', JSON.stringify(updatedSprints));
  };

  // Handle creating a new sprint and updating the state and localStorage
  const handleCreateSprint = (newSprint) => {
    const updatedSprints = [...sprints, newSprint];
    setSprints(updatedSprints);
    updateLocalStorage(updatedSprints);
    setShowCreateModal(false);
  };

  return (
    <div className="sprint-board">
      <header className="page-header">
        <h1>Sprint Board</h1>
        <button className="create-sprint-btn" onClick={() => setShowCreateModal(true)}>
          + Create Sprint
        </button>
      </header>
      <table className="sprint-table">
        <thead>
          <tr>
            <th>Sprint</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {sprints.map((sprint) => (
            <tr key={sprint.id} onClick={() => handleSprintClick(sprint)}>
              <td>{sprint.name}</td>
              <td>{sprint.startDate}</td>
              <td>{sprint.endDate}</td>
              <td>{sprint.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Show SprintModal when creating a new sprint */}
      {showCreateModal && (
        <SprintModal
          onSave={handleCreateSprint}
          onClose={() => setShowCreateModal(false)}
        />
      )}
    </div>
  );
};

export default SprintBoard;
