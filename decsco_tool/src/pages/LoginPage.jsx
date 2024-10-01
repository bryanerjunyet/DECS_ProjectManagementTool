import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';
import logo from '../utils/decs_logo.png';

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      onLogin(user);
      navigate('/sprint-board');
    }
  }, [navigate, onLogin]);

  const handleLogin = async (e) => {
    e.preventDefault();

    // Verifies username and password
    try {
      // Checks if username and password are valid
      const loginRes = await fetch(`http://localhost:3001/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_name: username,
          password: password
        }),
      });

      if (loginRes.status === 200) {
        const loginData = await loginRes.json();
        const user = {
          username: username,
          user_token: loginData.user_token
        }
        localStorage.setItem('user', JSON.stringify(user));
        onLogin(user);
        navigate('/sprint-board');
      } else if (loginRes.status === 401) {
        setError('Invalid username or password');
      } else {
        setError('An error occurred during login. Please try again or contact support.');
        throw new Error(loginRes.message);
      }
    } catch (error) {
      console.error('Failed to verify login:', error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <img src={logo} alt="DECS Co. Logo" className="login-logo" />
        <p className="login-title">
            DECS Company<br />Project Tool
        </p>
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <input
              className="username-input"
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <input
              className="password-input"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="error-message">{error}</p>}
          <button type="submit" className="login-button">Sign In</button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;