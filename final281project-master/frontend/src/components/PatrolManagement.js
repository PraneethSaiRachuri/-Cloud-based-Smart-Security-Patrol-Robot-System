import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/patrolmanagement.css';
import axios from 'axios';
import { AuthContext } from '../App';

const PatrolManagement = () => {
    const { setIsAuthenticated } = useContext(AuthContext);
    const navigate = useNavigate();

    const [robotId, setRobotId] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [startDestination, setStartDestination] = useState('');
    const [endDestination, setEndDestination] = useState('');
    const [scheduleFrequency, setScheduleFrequency] = useState('daily'); // Default value
    const [patrols, setPatrols] = useState([]);
    const [message, setMessage] = useState('');

    // Dummy Data for Patrols
    const dummyData = [
        {
            activeSchedules: 1,
            endDestination: "Location A",
            endTime: "Thu, 14 Nov 2024 16:00:00 GMT",
            pathCoordinates: "POINT(1 2, 3 4, 5 6)",
            robotId: 1,
            scheduleFrequency: "daily",
            scheduleId: 1,
            startDestination: "Location B",
            startTime: "Thu, 14 Nov 2024 08:00:00 GMT",
        },
        {
            activeSchedules: 1,
            endDestination: "Santa Clara",
            endTime: "Mon, 09 Dec 2024 12:00:00 GMT",
            pathCoordinates: '[{"lat":37.7749,"lng":-122.4194},{"lat":37.7849,"lng":-122.4294}]',
            robotId: 2,
            scheduleFrequency: "daily",
            scheduleId: 2,
            startDestination: "San Jose",
            startTime: "Mon, 09 Dec 2024 10:00:00 GMT",
        },
        {
            activeSchedules: 1,
            endDestination: "Location C",
            endTime: "Mon, 09 Dec 2024 12:00:00 GMT",
            pathCoordinates: "",
            robotId: 3,
            scheduleFrequency: "weekly",
            scheduleId: 3,
            startDestination: "Location D",
            startTime: "Mon, 09 Dec 2024 10:00:00 GMT",
        },
    ];

    const handleSignOut = () => {
        setIsAuthenticated(false);
        navigate('/');
    };

    useEffect(() => {
        // Use dummy data for now
        setPatrols(dummyData);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        if (!robotId || !startTime || !endTime || !startDestination || !endDestination || !scheduleFrequency) {
            alert('Please fill in all fields.');
            return;
        }

        const patrolData = {
            scheduleId: patrols.length + 1, // Generate a new scheduleId
            robotId,
            startTime,
            endTime,
            startDestination,
            endDestination,
            scheduleFrequency,
            activeSchedules: 1, // Default to active
            pathCoordinates: '', // No path coordinates for now
        };

        console.log("Sending patrol data:", patrolData); // Debugging log for outgoing data

        try {
            // Simulating an API response with a delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            setMessage('Patrol created successfully!');
            setPatrols((prev) => [...prev, patrolData]); // Add new patrol locally
            // Clear form fields
            setRobotId('');
            setStartTime('');
            setEndTime('');
            setStartDestination('');
            setEndDestination('');
            setScheduleFrequency('daily');
        } catch (error) {
            console.error('Error saving patrol:', error.message); // Debugging log for errors
            setMessage('Failed to save patrol.');
        }
    };

    return (
        <div className="dashboard-container">
            {/* Sidebar */}
            <div className="sidebar">
                <div className="project-name">Smart Security Patrol Robot</div>
                <ul>
                    <li onClick={() => navigate('/dashboard')}><i className="fas fa-home"></i><span>Home</span></li>
                    <li onClick={() => navigate('/user-management')}><i className="fas fa-user"></i><span>Users</span></li>
                    <li onClick={() => navigate('/robot-management')}><i className="fas fa-robot"></i><span>Robot Management</span></li>
                    <li onClick={() => navigate('/patrol-management')}><i className="fas fa-robot"></i><span>Patrol Management</span></li>
                    <li onClick={() => navigate('/alerts')}><i className="fas fa-bell"></i><span>Alerts</span></li>
                    <li onClick={handleSignOut}><i className="fas fa-sign-out-alt"></i><span>Sign Out</span></li>
                </ul>
            </div>

            {/* Top Bar */}
            <div className="top-bar">
                <h2>Patrol Management</h2>
                <div className="top-bar-right">
                    <button className="sign-out-btn" onClick={handleSignOut}>Sign Out</button>
                </div>
            </div>

            {/* Main Content */}
            <div className="main-content">
                <div className="simple-patrol-management">
                    <h2>Assign Patrol Route</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Robot ID:</label>
                            <input
                                type="text"
                                value={robotId}
                                onChange={(e) => setRobotId(e.target.value)}
                                placeholder="Enter Robot ID"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Start Time:</label>
                            <input
                                type="datetime-local"
                                value={startTime}
                                onChange={(e) => setStartTime(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>End Time:</label>
                            <input
                                type="datetime-local"
                                value={endTime}
                                onChange={(e) => setEndTime(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Start Destination:</label>
                            <input
                                type="text"
                                value={startDestination}
                                onChange={(e) => setStartDestination(e.target.value)}
                                placeholder="Enter Start Location"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>End Destination:</label>
                            <input
                                type="text"
                                value={endDestination}
                                onChange={(e) => setEndDestination(e.target.value)}
                                placeholder="Enter End Location"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Schedule Frequency:</label>
                            <select
                                value={scheduleFrequency}
                                onChange={(e) => setScheduleFrequency(e.target.value)}
                                required
                            >
                                <option value="daily">Daily</option>
                                <option value="weekly">Weekly</option>
                                <option value="monthly">Monthly</option>
                            </select>
                        </div>
                        <button type="submit" className="btn-save">Save Patrol</button>
                    </form>

                    {message && <p className="message">{message}</p>}

                    <h3>Patrol List</h3>

                    {patrols.length > 0 ? (
                        patrols.map((patrol) => (
                            <div key={patrol.scheduleId} className="patrol-container">
                                <h4>Patrol for Schedule ID: {patrol.scheduleId}</h4>
                                <table className="patrol-table">
                                    <thead>
                                        <tr>
                                            <th>Schedule ID</th>
                                            <th>Robot ID</th>
                                            <th>Start Time</th>
                                            <th>End Time</th>
                                            <th>Start Destination</th>
                                            <th>End Destination</th>
                                            <th>Frequency</th>
                                            <th>Active</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>{patrol.scheduleId}</td>
                                            <td>{patrol.robotId}</td>
                                            <td>{new Date(patrol.startTime).toLocaleString()}</td>
                                            <td>{new Date(patrol.endTime).toLocaleString()}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        ))
                    ) : (
                        <p>No patrols assigned yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PatrolManagement;
