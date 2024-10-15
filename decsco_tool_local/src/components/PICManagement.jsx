import React, { createContext, useContext, useState, useEffect } from 'react';
import './PICManagement.css';

// Create context for PIC management
export const PICContext = createContext();

// Create custom hook for PIC updates
export const usePICUpdates = () => {
  const context = useContext(PICContext);
  if (!context) {
    throw new Error('usePICUpdates must be used within a PICProvider');
  }
  return context;
};

// Create context provider component
export const PICProvider = ({ children }) => {
  const [users, setUsers] = useState([]);

  const loadUsers = () => {
    const validUsers = JSON.parse(localStorage.getItem('validUsers') || '[]');
    setUsers(validUsers.map(user => ({
      username: user.username,
      email: user.email
    })));
  };

  // Add a refresh function that can be called from other components
  const refreshUsers = () => {
    loadUsers();
  };

  useEffect(() => {
    loadUsers();

    // Listen for custom event for staff updates
    const handleStaffUpdate = () => {
      loadUsers();
    };

    window.addEventListener('staffUpdated', handleStaffUpdate);
    window.addEventListener('storage', loadUsers);

    return () => {
      window.removeEventListener('staffUpdated', handleStaffUpdate);
      window.removeEventListener('storage', loadUsers);
    };
  }, []);

  return (
    <PICContext.Provider value={{ users, refreshUsers }}>
      {children}
    </PICContext.Provider>
  );
};