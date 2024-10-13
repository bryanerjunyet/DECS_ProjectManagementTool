// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import './NavigationSidebar.css';
// import AdminLogin from './AdminLogin';

// function NavigationSidebar({ username, onLogout }) {
//   const [showRoleDropdown, setShowRoleDropdown] = useState(false);
//   const [showAdminLogin, setShowAdminLogin] = useState(false);

//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     onLogout()
//   };

//   const handleRoleSelection = (role) => {
//     setShowRoleDropdown(false);
//     // Redirect to the appropriate team board based on the selected role
//     if (role === 'admin') {
//       setShowAdminLogin(true);
//     } else if (role === 'member') {
//       window.location.href = '/team-board/member';
//     }
//   };

//   const handleAdminLoginSubmit = (username, password) => {
//     if (username === 'Admin' && password === 'Admin12345') {
//       window.location.href = '/admin-team-board';
//     } else {
//       alert('Invalid username or password');
//     }
//     setShowAdminLogin(false);
//   };

//   return (
//     <div className="navigation_sidebar">
//       <div className="logo">
//         <img src="src/utils/decs_logo.png" alt="DECS Co. Logo" />
//         <span className="logo-text">DECS Co.</span>
//       </div>
//       <nav>
//         <ul>
//           <li><Link to="/sprint-board" className="nav-link" activeClassName="nav-link--active">Sprint Board</Link></li>
//           <li><Link to="/product-backlog" className="nav-link" activeClassName="nav-link--active">Product Backlog</Link></li>
//           <li><Link to="/kanban-board" className="nav-link" activeClassName="nav-link--active">Kanban Board</Link></li>
//           <li><div className="team-board-dropdown">
//               <button className="nav-link" onClick={() => setShowRoleDropdown(!showRoleDropdown)}>Team Board</button>
//               {showRoleDropdown && (
//                 <div className="dropdown-content">
//                   <button onClick={() => handleRoleSelection('admin')}>Admin</button>
//                   <button onClick={() => handleRoleSelection('member')}>Team Member</button>
//                 </div>
//               )}
//             </div>
//           </li>
//         </ul>
//       </nav>
//       <div className="user-info">
//         <p>Good day, {username}</p>
//         <button className="logout" onClick={handleLogout}>Log out</button>
//       </div>
//       <AdminLogin isOpen={showAdminLogin} onClose={() => setShowAdminLogin(false)} onSubmit={handleAdminLoginSubmit}>
//         <div className="admin-login-form">
//           <label>
//             Username
//             <input type="text" name="username" />
//           </label>
//           <label>
//             Password
//             <input type="password" name="password" />
//           </label>
//           <button type="submit">Login</button>
//         </div>
//       </AdminLogin>
//     </div>
//   );
// }

// export default NavigationSidebar;

import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './NavigationSidebar.css';
import AdminLogin from './AdminLogin';

function NavigationSidebar({ username, userToken, onLogout }) {
  const [showTeamBoardOptions, setShowTeamBoardOptions] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    onLogout();
  };

  const handleTeamBoardClick = (e) => {
    e.preventDefault(); // Prevent default link behavior
    setShowTeamBoardOptions(true);
  };

  const handleUserTypeSelection = (userType) => {
    setShowTeamBoardOptions(false);
    if (userType === 'admin') {
      setShowAdminLogin(true);
    } else {
      navigate('/team-board/staff');
    }
  };

  const handleAdminLoginSubmit = async (username, password) => {
    // Here you would typically make an API call to verify admin credentials
    if (username === 'Admin' && password === 'Admin12345') {
      setShowAdminLogin(false);
      navigate('/team-board/admin');
    } else {
      alert('Invalid admin credentials');
    }
  };

  const isActive = (path) => {
    if (path === '/team-board') {
      return location.pathname.startsWith('/team-board');
    }
    return location.pathname === path;
  };

  return (
    <div className="navigation_sidebar">
      <div className="logo">
        <img src="src/utils/decs_logo.png" alt="DECS Co. Logo" />
        <span className="logo-text">DECS Co.</span>
      </div>
      <nav>
        <ul>
          <li><Link to="/sprint-board" className={`nav-link ${isActive('/sprint-board') ? 'active' : ''}`}>Sprint Board</Link></li>
          <li><Link to="/product-backlog" className={`nav-link ${isActive('/product-backlog') ? 'active' : ''}`}>Product Backlog</Link></li>
          <li><Link to="/kanban-board" className={`nav-link ${isActive('/kanban-board') ? 'active' : ''}`}>Kanban Board</Link></li>
          <li>
            <Link 
              to="/team-board"
              onClick={handleTeamBoardClick}
              className={`nav-link ${isActive('/team-board') ? 'active' : ''}`}
            >
              Team Board
            </Link>
          </li>
        </ul>
      </nav>
      <div className="user-info">
        <p>Good day, {username}</p>
        <button className="logout" onClick={handleLogout}>Log out</button>
      </div>

      {showTeamBoardOptions && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Select User Type</h2>
            <button className="modal-button" onClick={() => handleUserTypeSelection('admin')}>Admin</button>
            <button className="modal-button" onClick={() => handleUserTypeSelection('staff')}>Staff</button>
            <button className="modal-button close" onClick={() => setShowTeamBoardOptions(false)}>Close</button>
          </div>
        </div>
      )}

      <AdminLogin 
        isOpen={showAdminLogin} 
        onClose={() => setShowAdminLogin(false)}
        onSubmit={handleAdminLoginSubmit}
      />
    </div>
  );
}

export default NavigationSidebar;