import React, { useState, createContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import UserManagement from './components/UserManagement';
import RobotManagement from './components/RobotManagement';
import Alerts from './components/Alerts';
import PatrolManagement from './components/PatrolManagement';
import SimulationManagement from './components/SimulationManagement'; // Import Simulation Management
import ErrorBoundary from './components/ErrorBoundary';

export const AuthContext = createContext();

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <AuthContext.Provider value={{ isAuthenticated, setIsAuthenticated }}>
      <Router>
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/" />} />
            <Route path="/patrol-management" element={isAuthenticated ? <PatrolManagement /> : <Navigate to="/" />} />
            <Route path="/user-management" element={isAuthenticated ? <UserManagement /> : <Navigate to="/" />} />
            <Route path="/robot-management" element={isAuthenticated ? <RobotManagement /> : <Navigate to="/" />} />
            <Route path="/alerts" element={isAuthenticated ? <Alerts /> : <Navigate to="/" />} />
            <Route path="/simulation-management" element={isAuthenticated ? <SimulationManagement /> : <Navigate to="/" />} />
          </Routes>
        </ErrorBoundary>
      </Router>
    </AuthContext.Provider>
  );
};

export default App;
