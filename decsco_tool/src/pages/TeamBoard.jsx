import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './TeamBoard.css';  // Ensure path is correct

const TeamBoard = ({ userToken }) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const { userType } = useParams();
  const isAdmin = userType === 'admin'; // Check if admin
  const [teamMembers, setTeamMembers] = useState([
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', workingHours: '40' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', workingHours: '35' },
    { id: 3, name: 'Alice Johnson', email: 'alice.johnson@example.com', workingHours: '45' },
  ]);
  const [showGraphModal, setShowGraphModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [memberToDelete, setMemberToDelete] = useState(null);
  const [tasksToReassign, setTasksToReassign] = useState([]);

  const handleDateChange = (e, setDateFunction) => {
    setDateFunction(e.target.value);
  };

  const handleGraphButtonClick = (member) => {
    setSelectedMember(member);
    setShowGraphModal(true);
  };

  const closeModal = () => {
    setShowGraphModal(false);
    setSelectedMember(null);
  };

  const loadTeamMembers = async () => {
    try {
      const response = await fetch(
        `http://localhost:3001/team-members?user_token=${userToken}&start_date=${startDate}&end_date=${endDate}`
      );
      if (!response.ok) throw new Error('Unable to retrieve team members.');
      const data = await response.json();
      setTeamMembers(data);
    } catch (err) {
      console.error('Error fetching team members:', err);
    }
  };

  const handleDeleteUser = async (userId) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this user?');
    if (confirmDelete) {
      try {
        const response = await fetch(`http://localhost:3001/users?user_token=${userId}`, {
          method: 'DELETE',
        });

        if (response.status === 204) {
          // Reload the team members after successful deletion
          loadTeamMembers();
        } else if (response.status === 409) {
          // Handle if user has assigned tasks
          const data = await response.json();
          setTasksToReassign(data);
          setMemberToDelete(userId);
        } else {
          const data = await response.json();
          console.error('Error deleting user:', data.errors || 'Unknown error');
        }
      } catch (err) {
        console.error('Error deleting user:', err);
      }
    }
  };

  const handleReassignTasks = async (newUserId) => {
    try {
      await fetch('http://localhost:3001/reassign-tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_token: memberToDelete,
          new_user_token: newUserId,
        }),
      });

      // Delete the user after reassigning tasks
      await fetch(`http://localhost:3001/users?user_token=${memberToDelete}`, {
        method: 'DELETE',
      });

      setMemberToDelete(null);
      setTasksToReassign([]);
      loadTeamMembers();
    } catch (err) {
      console.error('Error reassigning tasks:', err);
    }
  };

  return (
    <div className="team-board">
      <header>
        <h1>{isAdmin ? 'Admin Board' : 'Team Board'}</h1>
        <div className="date-inputs">
          <label>
            Start Date:
            <input
              type="date"
              value={startDate}
              onChange={(e) => handleDateChange(e, setStartDate)}
            />
          </label>
          <label>
            End Date:
            <input
              type="date"
              value={endDate}
              onChange={(e) => handleDateChange(e, setEndDate)}
            />
          </label>
        </div>
      </header>

      <div className="team-table-container">
        <table className="team-table">
          <thead>
            <tr>
              <th>STAFF</th>
              <th>EMAIL</th>
              <th>WORKING HOURS</th>
            </tr>
          </thead>
          <tbody>
            {teamMembers.map((member) => (
              <tr key={member.id}>
                <td>
                  {member.name}{' '}
                  {isAdmin && (
                    <button onClick={() => handleDeleteUser(member.id)}>Delete</button>
                  )}
                </td>
                <td>{member.email}</td>
                <td className="working-hours-cell">
                  {member.workingHours}
                  <button
                    className="graph-button"
                    onClick={() => handleGraphButtonClick(member)}
                  >
                    View Graph
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showGraphModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Graph for {selectedMember?.name}</h2>
            <div className="graph-placeholder">
              <p>Graph will be displayed here.</p>
            </div>
            <button className="close-button" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}

      {memberToDelete && (
        <div className="reassign-tasks">
          <h2>Reassign Tasks</h2>
          <p>The user has tasks assigned. Please select a new user to reassign the tasks to:</p>
          <select onChange={(e) => handleReassignTasks(e.target.value)}>
            <option value="">Select a user</option>
            {teamMembers.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
};

export default TeamBoard;
