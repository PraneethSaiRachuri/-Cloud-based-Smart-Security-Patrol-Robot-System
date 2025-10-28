import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/simulationmanagement.css';
import axios from 'axios';
import { AuthContext } from '../App';

const SimulationManagement = () => {
    const { setIsAuthenticated } = useContext(AuthContext);
    const navigate = useNavigate();

    const [robotId, setRobotId] = useState('');
    const [scheduleId, setScheduleId] = useState('');
    const [simulationStartTime, setSimulationStartTime] = useState('');
    const [robotBehavior, setRobotBehavior] = useState('');
    const [environmentConfig, setEnvironmentConfig] = useState('');
    const [simulationParameters, setSimulationParameters] = useState('');
    const [simulations, setSimulations] = useState([]);
    const [message, setMessage] = useState('');

    // Dummy Data for Display
    const dummySimulations = [
        {
            environmentConfig: '{"obstacles": ["tree", "rock"]}',
            eventLogs: null,
            robotBehavior: '{"speed": "normal", "pattern": "zigzag"}',
            robotId: 1,
            scheduleId: 1,
            simulationEndTime: null,
            simulationId: 1,
            simulationParameters: '{"maxSpeed": 10, "minSpeed": 2}',
            simulationStartTime: "Sun, 08 Dec 2024 08:00:00 GMT",
        },
        {
            environmentConfig: '{"obstacles": ["tree", "rock"]}',
            eventLogs: null,
            robotBehavior: '{"speed": "normal", "pattern": "zigzag"}',
            robotId: 1,
            scheduleId: 1,
            simulationEndTime: null,
            simulationId: 2,
            simulationParameters: '{"maxSpeed": 10, "minSpeed": 2}',
            simulationStartTime: "Sun, 08 Dec 2024 08:00:00 GMT",
        },
        {
            environmentConfig: '{"obstacles": ["tree", "rock"]}',
            eventLogs: null,
            robotBehavior: '{"speed": "normal", "pattern": "zigzag"}',
            robotId: 1,
            scheduleId: 1,
            simulationEndTime: null,
            simulationId: 3,
            simulationParameters: '{"maxSpeed": 10, "minSpeed": 2}',
            simulationStartTime: "Sun, 08 Dec 2024 08:00:00 GMT",
        },
    ];

    const handleSignOut = () => {
        setIsAuthenticated(false);
        navigate('/');
    };

    // Set dummy simulations when the component mounts
    useEffect(() => {
        setSimulations(dummySimulations);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        if (!robotId || !scheduleId || !simulationStartTime || !robotBehavior || !environmentConfig || !simulationParameters) {
            alert('Please fill in all fields.');
            return;
        }

        const simulationData = {
            robotId,
            scheduleId,
            simulationStartTime,
            robotBehavior,
            environmentConfig,
            simulationParameters,
        };

        console.log("Sending simulation data:", simulationData); // Debug log for outgoing data

        try {
            const response = await axios.post('http://localhost:5000/api/simulations/create', simulationData, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            console.log("Response:", response.data); // Debug log for response
            setMessage(response.data.message || 'Simulation created successfully!');
            setSimulations((prev) => [...prev, { ...simulationData, simulationId: response.data.simulationId }]); // Add new simulation to the list
        } catch (error) {
            console.error('Error saving simulation:', error.response ? error.response.data : error.message);
            setMessage('Failed to create simulation.');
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
                    <li onClick={() => navigate('/simulation-management')}><i className="fas fa-play-circle"></i><span>Simulations</span></li>
                    <li onClick={handleSignOut}><i className="fas fa-sign-out-alt"></i><span>Sign Out</span></li>
                </ul>
            </div>

            {/* Top Bar */}
            <div className="top-bar">
                <h2>Simulation Management</h2>
                <div className="top-bar-right">
                    <button className="sign-out-btn" onClick={handleSignOut}>Sign Out</button>
                </div>
            </div>

            <div className="main-content">
                <div className="simulation-management">
                    <h2>Create Simulation</h2>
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
                            <label>Schedule ID:</label>
                            <input
                                type="text"
                                value={scheduleId}
                                onChange={(e) => setScheduleId(e.target.value)}
                                placeholder="Enter Schedule ID"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Simulation Start Time:</label>
                            <input
                                type="datetime-local"
                                value={simulationStartTime}
                                onChange={(e) => setSimulationStartTime(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Robot Behavior:</label>
                            <input
                                type="text"
                                value={robotBehavior}
                                onChange={(e) => setRobotBehavior(e.target.value)}
                                placeholder="Enter Robot Behavior"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Environment Config:</label>
                            <input
                                type="text"
                                value={environmentConfig}
                                onChange={(e) => setEnvironmentConfig(e.target.value)}
                                placeholder="Enter Environment Configuration"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Simulation Parameters:</label>
                            <input
                                type="text"
                                value={simulationParameters}
                                onChange={(e) => setSimulationParameters(e.target.value)}
                                placeholder="Enter Simulation Parameters"
                                required
                            />
                        </div>
                        <button type="submit" className="btn-save">Create Simulation</button>
                    </form>

                    {message && <p className="message">{message}</p>}

                    <h3>Simulation List</h3>
                    <table className="simulations-table">
                        <thead>
                            <tr>
                                <th>Simulation ID</th>
                                <th>Robot ID</th>
                                <th>Schedule ID</th>
                                <th>Start Time</th>
                                <th>End Time</th>
                                <th>Behavior</th>
                                <th>Environment Config</th>
                                <th>Parameters</th>
                            </tr>
                        </thead>
                        <tbody>
                            {simulations.map((simulation) => (
                                <tr key={simulation.simulationId}>
                                    <td>{simulation.simulationId}</td>
                                    <td>{simulation.robotId}</td>
                                    <td>{simulation.scheduleId}</td>
                                    <td>{new Date(simulation.simulationStartTime).toLocaleString()}</td>
                                    <td>{simulation.simulationEndTime ? new Date(simulation.simulationEndTime).toLocaleString() : 'Ongoing'}</td>
                                    <td>{JSON.parse(simulation.robotBehavior).pattern}</td>
                                    <td>{JSON.parse(simulation.environmentConfig).obstacles.join(', ')}</td>
                                    <td>{JSON.parse(simulation.simulationParameters).maxSpeed}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default SimulationManagement;
