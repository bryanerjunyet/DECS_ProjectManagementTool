import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './TeamBoard.css';

const TeamBoard = ({ userToken }) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const { userType } = useParams();
  const isAdmin = userType === 'admin';
  const [teamMembers, setTeamMembers] = useState([
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', workingHours: '40' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', workingHours: '35' },
    { id: 3, name: 'Alice Johnson', email: 'alice.johnson@example.com', workingHours: '45' },
  ]);
  const [showGraphModal, setShowGraphModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [showReassignModal, setShowReassignModal] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState(null);
  const [showPasswordChangeModal, setShowPasswordChangeModal] = useState(false);
  const [showStaffPasswordChangeModal, setShowStaffPasswordChangeModal] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedStaffMember, setSelectedStaffMember] = useState('');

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
    setShowReassignModal(false);
    setMemberToDelete(null);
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
          loadTeamMembers();
        } else if (response.status === 409) {
          setMemberToDelete(userId);
          setShowReassignModal(true);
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

      await fetch(`http://localhost:3001/users?user_token=${memberToDelete}`, {
        method: 'DELETE',
      });

      setShowReassignModal(false);
      setMemberToDelete(null);
      loadTeamMembers();
    } catch (err) {
      console.error('Error reassigning tasks:', err);
    }
  };

  const handleChangePassword = async (isAdminPassword = true) => {
    if (newPassword !== confirmPassword) {
      alert("Passwords don't match!");
      clearPasswordFields();
      return;
    }

    try {
      const endpoint = isAdminPassword ? 'change-admin-password' : 'change-staff-password';
      const response = await fetch(`http://localhost:3001/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_token: isAdminPassword ? userToken : selectedStaffMember,
          new_password: newPassword,
        }),
      });

      if (response.ok) {
        alert('Password changed successfully!');
        closePasswordModals();
      } else {
        const errorData = await response.json();
        alert(errorData.error || 'Failed to change password');
      }
    } catch (err) {
      console.error('Error changing password:', err);
      alert('An error occurred while changing the password');
    } finally {
      clearPasswordFields();
    }
  };

  const clearPasswordFields = () => {
    setNewPassword('');
    setConfirmPassword('');
    setSelectedStaffMember('');
  };

  const closePasswordModals = () => {
    setShowPasswordChangeModal(false);
    setShowStaffPasswordChangeModal(false);
    clearPasswordFields();
  };

  return (
    <div className="team-board">
      <header className="page-header">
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
        {/* {isAdmin && (
          <>
            <button className="change-password-button" onClick={() => setShowPasswordChangeModal(true)}>
              Admin Password
            </button>
            <button className="change-password-button" onClick={() => setShowStaffPasswordChangeModal(true)}>
              Staff Password
            </button>
          </>
        )} */}
      </header>
      {isAdmin && (
        <>
          <button className="change-admin-password-button" onClick={() => setShowPasswordChangeModal(true)}>
            Change Admin Password
          </button>
          <button className="change-staff-password-button" onClick={() => setShowStaffPasswordChangeModal(true)}>
            Change Staff Password
          </button>
        </>
      )}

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
                <td className="staff-cell">
                  {isAdmin && (
                    <button 
                      className="action-button delete-button"
                      onClick={() => handleDeleteUser(member.id)}
                    >
                      Delete
                    </button>
                  )}
                  <span>{member.name}</span>
                </td>
                <td>{member.email}</td>
                <td className="working-hours-cell">
                  <span>{member.workingHours}</span>
                  <button
                    className="action-button graph-button"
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

      {showReassignModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content reassign-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Reassign Tasks</h2>
            <p>The user has tasks assigned. Please select a new user to reassign the tasks to:</p>
            <select onChange={(e) => handleReassignTasks(e.target.value)}>
              <option value="">Select a user</option>
              {teamMembers.filter(member => member.id !== memberToDelete).map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name}
                </option>
              ))}
            </select>
            <button className="close-button" onClick={closeModal}>Cancel</button>
          </div>
        </div>
      )}

      {showPasswordChangeModal && (
        <div className="modal-overlay" onClick={closePasswordModals}>
          <div className="modal-content password-change-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Change Admin Password</h2>
            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button onClick={() => handleChangePassword(true)}>Change Password</button>
            <button onClick={closePasswordModals}>Cancel</button>
          </div>
        </div>
      )}

      {showStaffPasswordChangeModal && (
        <div className="modal-overlay" onClick={closePasswordModals}>
          <div className="modal-content password-change-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Change Staff Password</h2>
            <div className="select-wrapper">
              <select 
                value={selectedStaffMember}
                onChange={(e) => setSelectedStaffMember(e.target.value)}
              >
                <option value="">Select a staff member</option>
                {teamMembers.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button onClick={() => handleChangePassword(false)}>Change Password</button>
            <button onClick={closePasswordModals}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamBoard;