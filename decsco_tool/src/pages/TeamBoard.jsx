// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './TeamBoard.css';

// const TeamBoard = () => {
//   const [teamMembers, setTeamMembers] = useState([]);
//   const [startDate, setStartDate] = useState('');
//   const [endDate, setEndDate] = useState('');
//   const navigate = useNavigate();

//   useEffect(() => {
//     loadTeamMembers();
//   }, []);

//   const loadTeamMembers = async () => {
//     try {
//       // Fetch team members from the backend
//       const response = await fetch('http://localhost:3001/team-members');
//       if (!response.ok) {
//         throw new Error('Unable to retrieve team members from database.');
//       }
//       const data = await response.json();
//       setTeamMembers(data);
//     } catch (err) {
//       console.error('Error fetching team members:', err);
//     }
//   };

//   const handleDateChange = (e, setDateFunction) => {
//     setDateFunction(e.target.value);
//   };

//   const handleMemberClick = (memberId) => {
//     // Navigate to the individual team member's page
//     navigate(`/team-member/${memberId}`);
//   };

//   return (
//     <div className="team-board">
//       <header className="page-header">
//         <h1>Team Board</h1>
//         <div className="date-inputs">
//           <input
//             type="date"
//             value={startDate}
//             onChange={(e) => handleDateChange(e, setStartDate)}
//             placeholder="Start Date"
//           />
//           <input
//             type="date"
//             value={endDate}
//             onChange={(e) => handleDateChange(e, setEndDate)}
//             placeholder="End Date"
//           />
//         </div>
//       </header>
//       <div className="team-table-container">
//         <table className="team-table">
//           <thead>
//             <tr>
//               <th>STAFF</th>
//               <th>EMAIL</th>
//               <th>WORKING HOURS</th>
//             </tr>
//           </thead>
//           <tbody>
//             {teamMembers.map((member) => (
//               <tr key={member.id} onClick={() => handleMemberClick(member.id)}>
//                 <td>{member.name}</td>
//                 <td>{member.email}</td>
//                 <td>{member.workingHours}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default TeamBoard;
import React, { useState, useEffect } from 'react';
import { useParams} from 'react-router-dom';
import './TeamBoard.css';

const TeamBoard = ({ userToken }) => {
  //const [teamMembers, setTeamMembers] = useState([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const { userType } = useParams();
  const isAdmin = userType === 'admin';
  const [teamMembers, setTeamMembers] = useState([
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', workingHours: '40' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', workingHours: '35' },
    { id: 3, name: 'Alice Johnson', email: 'alice.johnson@example.com', workingHours: '45' },
  ]);
  const [memberToDelete, setMemberToDelete] = useState(null);
  const [tasksToReassign, setTasksToReassign] = useState([]);

  useEffect(() => {
    loadTeamMembers();
  }, [userToken, startDate, endDate]);

  const loadTeamMembers = async () => {
    try {
      const response = await fetch(`http://localhost:3001/team-members?user_token=${userToken}&start_date=${startDate}&end_date=${endDate}`);
      if (!response.ok) {
        throw new Error('Unable to retrieve team members from database.');
      }
      const data = await response.json();
      setTeamMembers(data);
    } catch (err) {
      console.error('Error fetching team members:', err);
    }
  };

  const handleDateChange = (e, setDateFunction) => {
    setDateFunction(e.target.value);
  };

  const handleDeleteUser = async (userId) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this user?');
    if (confirmDelete) {
      try {
        const response = await fetch(`http://localhost:3001/users?user_token=${userId}`, {
          method: 'DELETE',
        });

        if (response.status === 204) {
          // User deleted successfully
          loadTeamMembers();
        } else if (response.status === 409) {
          // User has assigned tasks
          const data = await response.json();
          setTasksToReassign(data);
          setMemberToDelete(userId);
        } else if (response.status === 400) {
          // Incorrect input
          const data = await response.json();
          console.error('Incorrect input:', data.errors);
        } else {
          throw new Error('Unable to delete user.');
        }
      } catch (err) {
        console.error('Error deleting user:', err);
      }
    }
  };

  const handleReassignTasks = async (newUserId) => {
    try {
      // Call the backend to reassign tasks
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

      // Delete the user after tasks are reassigned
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
      <header className="page-header">
        <h1>{isAdmin ? 'Admin Team Board' : 'Team Board'}</h1>
        <div className="date-inputs">
          <label>
            Start Date: 
            <input
              type="date"
              value={startDate}
              onChange={(e) => handleDateChange(e, setStartDate)}
              placeholder="Start Date"
            />
          </label>
          <label>
            End Date:  
            <input
              type="date"
              value={endDate}
              onChange={(e) => handleDateChange(e, setEndDate)}
              placeholder="End Date"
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
                <td>{member.name} {isAdmin && (
                    <button onClick={() => handleDeleteUser(member.id)}>Delete</button>
                  )}</td>
                <td>{member.email}</td>
                <td>{member.workingHours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {memberToDelete && (
        <div className="reassign-tasks">
          <h2>Reassign Tasks</h2>
          <p>The user has tasks assigned. Please select a new user to reassign the tasks to:</p>
          <select onChange={(e) => handleReassignTasks(e.target.value)}>
            <option value="">Select a user</option>
            {teamMembers.map((member) => (
              <option key={member.id} value={member.id}>{member.name}</option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
};

export default TeamBoard;