import React, { useState, useEffect } from 'react';
import './SprintBoard.css';

const SprintBoard = () => {
  const [sprints, setSprints] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showSprintDetails, setShowSprintDetails] = useState(false);
  const [selectedSprint, setSelectedSprint] = useState(null);

  useEffect(() => {
    const storedSprints = JSON.parse(localStorage.getItem('sprints')) || [];
    setSprints(storedSprints);
  }, []);

  return (
    <div className="sprint-board">
      <header className="page-header">
        <h1>Sprint Board</h1>
        <button className="create-sprint-btn" onClick={() => setShowCreateModal(true)}>
          + Create Sprint
        </button>
      </header>
      {/* Sprint table and modal will be added later */}
    </div>
  );
};

export default SprintBoard;
