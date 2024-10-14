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
import { useParams } from 'react-router-dom';
import './TeamBoard.css';

const TeamBoard = ({ userToken }) => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const { userType } = useParams();
  const isAdmin = userType === 'admin';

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

  return (
    <div className="team-board">
      <header className="page-header">
        <h1>{isAdmin ? 'Admin Team Board' : 'Team Board'}</h1>
        <div className="date-inputs">
          <input
            type="date"
            value={startDate}
            onChange={(e) => handleDateChange(e, setStartDate)}
            placeholder="Start Date"
          />
          <input
            type="date"
            value={endDate}
            onChange={(e) => handleDateChange(e, setEndDate)}
            placeholder="End Date"
          />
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
                <td>{member.name}</td>
                <td>{member.email}</td>
                <td>{member.workingHours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeamBoard;