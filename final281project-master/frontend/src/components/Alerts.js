import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import axios from 'axios';
import '../styles/alerts.css';

const Alerts = () => {
  const { setIsAuthenticated } = useContext(AuthContext);
  const [alerts, setAlerts] = useState([]);
  const [resolvedAlerts, setResolvedAlerts] = useState([]);
  const navigate = useNavigate();

  const handleSignOut = () => {
    setIsAuthenticated(false);
    navigate('/');
  };

  // Fetch current and resolved alerts
  const fetchAlerts = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:5000/api/alerts/alerts/');
      const currentAlerts = response.data.filter(alert => !alert.resolved);
      const resolvedAlerts = response.data.filter(alert => alert.resolved);
      setAlerts(currentAlerts);
      setResolvedAlerts(resolvedAlerts);
    } catch (err) {
      console.error('Error fetching alerts:', err);
    }
  };

  // Resolve an alert
  const resolveAlert = async (alertId) => {
    try {
      const response = await axios.delete(`http://127.0.0.1:5000/api/alerts/alerts/${alertId}`);
      alert(response.data.message);
      fetchAlerts(); // Refresh the alerts
    } catch (err) {
      console.error('Error resolving alert:', err);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  return (
    <div className="alerts-page">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="project-name">Smart Security Patrol Robot</div>
        <ul>
          <li onClick={() => navigate('/dashboard')}>
            <i className="fas fa-home"></i>
            <span>Home</span>
          </li>
          <li onClick={() => navigate('/user-management')}>
            <i className="fas fa-user"></i>
            <span>User Management</span>
          </li>
          <li onClick={() => navigate('/alerts')}>
            <i className="fas fa-bell"></i>
            <span>Alerts Management</span>
          </li>
          <li onClick={() => navigate('/patrol')}>
            <i className="fas fa-shield-alt"></i>
            <span>Patrol Management</span>
          </li>
          <li onClick={() => navigate('/schedule-monitoring')}>
            <i className="fas fa-clock"></i>
            <span>Schedule Management</span>
          </li>
        </ul>
      </div>

      {/* Top Bar */}
      <div className="top-bar">
    <h2>Alerts Management</h2> {/* Styled with white text */}
    <button className="sign-out-btn" onClick={handleSignOut}>Sign Out</button>
</div>


      {/* Main Content */}
      <div className="main-content">
        {/* Current Alerts */}
        <section>
          <h3>Current Alerts</h3>
          <div className="alerts-table-container">
            <table className="alerts-table">
              <thead>
                <tr>
                  <th>Alert ID</th>
                  <th>Robot ID</th>
                  <th>Alert Name</th>
                  <th>Severity</th>
                  <th>Timestamp</th>
                  <th>Location</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {alerts.length > 0 ? (
                  alerts.map(alert => (
                    <tr key={alert.alert_id} className={`alert-${alert.severity.toLowerCase()}`}>
                      <td>{alert.alert_id}</td>
                      <td>{alert.robot_id}</td>
                      <td>{alert.alert_name}</td>
                      <td>{alert.severity}</td>
                      <td>{alert.timestamp}</td>
                      <td>{alert.location}</td>
                      <td className="alert-actions">
                        <button className="acknowledge">Acknowledge</button>
                        <button className="resolve" onClick={() => resolveAlert(alert.alert_id)}>Resolve</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7">No active alerts</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Alert History */}
        <section className="alert-history">
          <h3>Alert History</h3>
          <div className="alerts-table-container">
            <table className="alerts-table">
              <thead>
                <tr>
                  <th>Alert ID</th>
                  <th>Robot ID</th>
                  <th>Alert Name</th>
                  <th>Severity</th>
                  <th>Timestamp</th>
                  <th>Location</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {resolvedAlerts.length > 0 ? (
                  resolvedAlerts.map(alert => (
                    <tr key={alert.alert_id}>
                      <td>{alert.alert_id}</td>
                      <td>{alert.robot_id}</td>
                      <td>{alert.alert_name}</td>
                      <td>{alert.severity}</td>
                      <td>{alert.timestamp}</td>
                      <td>{alert.location}</td>
                      <td>Resolved</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7">No resolved alerts</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Alerts;
