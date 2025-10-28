import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import '../styles/login.css';

const Login = () => {
  const { setIsAuthenticated } = useContext(AuthContext); // Authentication context
  const [email, setEmail] = useState(''); // Email state
  const [password, setPassword] = useState(''); // Password state
  const [error, setError] = useState(''); // Error state
  const navigate = useNavigate();

  // Handle Login Submit
  const handleLogin = async (e) => {
    e.preventDefault();
    setError(''); // Clear existing errors

    try {
      // Send login request to the backend
      const response = await fetch('http://127.0.0.1:5000/api/users/login', { // ✅ Updated path
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Login Successful:', data);
        setIsAuthenticated(true); // Set authentication to true
        navigate('/dashboard'); // Redirect to dashboard
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Invalid email or password'); // Display error message
      }
    } catch (error) {
      console.error('Login Error:', error);
      setError('An error occurred. Please try again later.');
    }
  };

  return (
    <div className="login-page">
      <header>
        <h1>Smart Security Patrol Robot Cloud Platform</h1>
      </header>
      <div className="login-container">
        <h2>Login</h2>
        {error && <p className="error">{error}</p>} {/* Display error */}
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="login-btn">Login</button>
        </form>
        <p className="register-redirect">
          Don't have an account? <a href="/register">Sign Up</a>
        </p>
      </div>
      <footer>
        <p>&copy; 2024 Smart Security Patrol Robot Cloud Platform</p>
      </footer>
    </div>
  );
};

export default Login;
