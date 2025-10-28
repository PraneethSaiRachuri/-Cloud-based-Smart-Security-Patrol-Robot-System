import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/robotmanagement.css";

const RobotManagement = () => {
  const [robots, setRobots] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showAddRobot, setShowAddRobot] = useState(false); // Toggle Add Robot Form
  const [robotName, setRobotName] = useState("");
  const [battery, setBattery] = useState("");
  const [status, setStatus] = useState("Active"); // Default status

  const navigate = useNavigate();

  // API Endpoints (updated to match your list)
  const API_URL = "http://127.0.0.1:5000/api/robots";
  const UPDATE_STATUS_URL = "http://127.0.0.1:5000/api/robot-state/robot-state"; // For updating robot status

  // Fetch robots on component mount
  useEffect(() => {
    fetchRobots();
  }, []);

  const fetchRobots = async () => {
    try {
      const response = await axios.get(API_URL); // robots.get_robots
      setRobots(response.data);
    } catch (err) {
      console.error("Error fetching robots:", err);
      setError("Unable to fetch robots. Please try again later.");
    }
  };

  const handleDelete = async (robotId) => {
    if (!window.confirm("Are you sure you want to delete this robot?")) return;

    try {
      await axios.delete(`${API_URL}/${robotId}`); // Delete robot using robots.create_robot endpoint
      setSuccess("Robot deleted successfully.");
      setRobots((prevRobots) =>
        prevRobots.filter((robot) => robot.id !== robotId)
      );
    } catch (err) {
      console.error("Error deleting robot:", err);
      setError("Unable to delete robot. Please try again.");
    }
  };

  const handleSearch = () => {
    if (!searchQuery) {
      fetchRobots(); // Reset to all robots if no search query
      return;
    }

    const filteredRobots = robots.filter((robot) =>
      robot.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setRobots(filteredRobots);
  };

  const handleAddRobot = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const newRobot = { name: robotName, battery, status };
      await axios.post(`${API_URL}/`, newRobot); // robots.create_robot
      setSuccess("Robot added successfully.");
      setShowAddRobot(false); // Hide the form after adding
      fetchRobots(); // Refresh the list of robots
    } catch (err) {
      console.error("Error adding robot:", err);
      setError("Unable to add robot. Please try again.");
    }
  };

  const handleStatusChange = async (robotId, newStatus) => {
    try {
      const response = await axios.put(`${UPDATE_STATUS_URL}/${robotId}`, {
        status: newStatus,
      }); // API for updating robot status
      setSuccess(response.data.message || "Status updated successfully!");
      // Update the robot's status locally
      setRobots((prevRobots) =>
        prevRobots.map((robot) =>
          robot.id === robotId ? { ...robot, status: newStatus } : robot
        )
      );
    } catch (err) {
      console.error("Error updating robot status:", err);
      setError("Unable to update robot status. Please try again.");
    }
  };

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="robot-management-page">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="project-name">Smart Security Patrol Robot</div>
        <ul>
          <li onClick={() => navigate("/dashboard")}>
            <i className="fas fa-home"></i>
            <span>Home</span>
          </li>
          <li onClick={() => navigate("/user-management")}>
            <i className="fas fa-user"></i>
            <span>User Management</span>
          </li>
          <li onClick={() => navigate("/alerts")}>
            <i className="fas fa-bell"></i>
            <span>Alerts Management</span>
          </li>
          <li onClick={() => navigate("/patrol")}>
            <i className="fas fa-shield-alt"></i>
            <span>Patrol Management</span>
          </li>
          <li onClick={() => navigate("/schedule-monitoring")}>
            <i className="fas fa-history"></i>
            <span>Schedule Management</span>
          </li>
        </ul>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <h1>Robot Management</h1>

        {/* Alerts for success/error */}
        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}

        {/* Controls */}
        <div className="controls">
          <input
            type="text"
            placeholder="Search by Robot Name"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button onClick={handleSearch}>Search</button>
          <button onClick={() => setShowAddRobot(!showAddRobot)}>
            {showAddRobot ? "Hide Add Robot" : "Add Robot"}
          </button>
        </div>

        {/* Add Robot Form */}
        {showAddRobot && (
          <div className="add-robot-form">
            <h2>Add New Robot</h2>
            <form onSubmit={handleAddRobot}>
              <label>Robot Name:</label>
              <input
                type="text"
                value={robotName}
                onChange={(e) => setRobotName(e.target.value)}
                required
              />
              <label>Battery Level (%):</label>
              <input
                type="number"
                value={battery}
                onChange={(e) => setBattery(e.target.value)}
                required
              />
              <label>Status:</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
              <button type="submit">Add Robot</button>
            </form>
          </div>
        )}

        {/* Robot Table */}
        <div className="robot-table-wrapper">
          <table className="robot-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Status</th>
                <th>Battery (%)</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {robots.length > 0 ? (
                robots.map((robot) => (
                  <tr key={robot.id}>
                    <td>{robot.id}</td>
                    <td>{robot.name}</td>
                    <td>
                      <select
                        value={robot.status}
                        onChange={(e) =>
                          handleStatusChange(robot.id, e.target.value)
                        }
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </td>
                    <td>{robot.battery || "N/A"}</td>
                    <td>
                      <button>Edit</button>
                      <button onClick={() => handleDelete(robot.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">No robots available</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RobotManagement;
