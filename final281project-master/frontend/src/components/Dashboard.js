import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import axios from 'axios';
import '../styles/dashboard.css';

const Dashboard = () => {
    const { setIsAuthenticated } = useContext(AuthContext);
    const [robots, setRobots] = useState([]);
    const [alerts, setAlerts] = useState([]);
    const [totalActiveRobots, setTotalActiveRobots] = useState(0);
    const [averageBattery, setAverageBattery] = useState(0);

    const navigate = useNavigate();

    const handleSignOut = () => {
        setIsAuthenticated(false);
        navigate('/');
    };

    useEffect(() => {
        async function fetchData() {
            try {
                const robotResponse = await axios.get('http://127.0.0.1:5000/api/robots/');
                const robotData = robotResponse.data;
                setRobots(robotData);

                setTotalActiveRobots(robotData.filter(robot => robot.status === 'active').length);
                const totalBattery = robotData.reduce((acc, robot) => acc + (robot.battery_level || 0), 0);
                setAverageBattery(robotData.length > 0 ? (totalBattery / robotData.length).toFixed(2) : 0);

                const alertsResponse = await axios.get('http://127.0.0.1:5000/api/alerts/alerts/');
                setAlerts(alertsResponse.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        }

        fetchData();
    }, []);

    const getRobotAlertsCount = (robotId) => {
        return alerts.filter(alert => alert.robot_id === robotId).length;
    };

    return (
        <div className="dashboard-container">
            <div className="sidebar">
  <div className="project-name">Smart Security Patrol Robot</div>
  <ul>
    <li onClick={() => navigate('/dashboard')}><i className="fas fa-home"></i><span>Home</span></li>
    <li onClick={() => navigate('/user-management')}><i className="fas fa-user"></i><span>Users</span></li>
    <li onClick={() => navigate('/robot-management')}><i className="fas fa-robot"></i><span>Robot Management</span></li>
    <li onClick={() => navigate('/patrol-management')}><i className="fas fa-robot"></i><span>Patrol Management</span></li>
    <li onClick={() => navigate('/simulation-management')}><i className="fas fa-play-circle"></i><span>Simulations</span></li>
    <li onClick={() => navigate('/alerts')}><i className="fas fa-bell"></i><span>Alerts</span></li>
    <li onClick={handleSignOut}><i className="fas fa-sign-out-alt"></i><span>Sign Out</span></li>
  </ul>
</div>


            <div className="top-bar">
                <h2>Dashboard</h2>
                <div className="top-bar-right">
                    <button className="sign-out-btn" onClick={handleSignOut}>Sign Out</button>
                </div>
            </div>

            <div className="main-content">
                <section className="metrics">
                    <div className="metric-card blue">
                        <h3>Total Active Robots</h3>
                        <p className="metric-value">{totalActiveRobots}</p>
                    </div>
                    <div className="metric-card green">
                        <h3>Average Battery</h3>
                        <p className="metric-value">{averageBattery}%</p>
                    </div>
                    <div className="metric-card red">
                        <h3>Unresolved Alerts</h3>
                        <p className="metric-value">{alerts.length}</p>
                    </div>
                </section>

                <div className="robot-status-section">
                    <h2>Robot Status</h2>
                    <table className="robot-status-table">
                        <thead>
                            <tr>
                                <th>Robot ID</th>
                                <th>Robot Name</th>
                                <th>Status</th>
                                <th>Battery</th>
                                <th>Alerts</th>
                                <th>Maintenance</th>
                            </tr>
                        </thead>
                        <tbody>
                            {robots.map(robot => (
                                <tr key={robot.robot_id}>
                                    <td>{robot.robot_id}</td>
                                    <td>{robot.name}</td>
                                    <td>
                                        <span className={`robot-status ${robot.status === 'active' ? 'active' : 'inactive'}`}>
                                            {robot.status}
                                        </span>
                                    </td>
                                    <td>{robot.battery_level != null ? `${robot.battery_level}%` : 'N/A'}</td>
                                    <td>{getRobotAlertsCount(robot.robot_id)}</td>
                                    <td>{robot.maintenance_flagged ? 'Yes' : 'No'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
