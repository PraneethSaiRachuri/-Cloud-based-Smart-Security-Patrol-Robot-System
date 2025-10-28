import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/user_management.css';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [role, setRole] = useState('Admin');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showCurrentUsers, setShowCurrentUsers] = useState(true);
    const [showAddUser, setShowAddUser] = useState(false);
    const navigate = useNavigate();
    const API_URL = 'http://127.0.0.1:5000/api/users'; // ✅ Updated API path

    // Fetch all users on component mount
    useEffect(() => {
        fetchUsers();
    }, []);

    // Fetch users from the server
    const fetchUsers = async () => {
        try {
            const response = await axios.get(API_URL);
            setUsers(response.data);
        } catch (err) {
            console.error('Error fetching users:', err);
            setError('Unable to fetch users. Please try again later.');
        }
    };

    // Handle form submission to create a new user
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        const userData = {
            username,
            email,
            password,
            phone_number: phoneNumber,
            role
        };

        try {
            const response = await axios.post(`${API_URL}/create`, userData);
            setSuccess(response.data.message);
            fetchUsers(); // Refresh users after adding
            resetForm();
        } catch (err) {
            console.error('Error creating user:', err);
            setError('Unable to create user. Please try again.');
        }
    };

    // Update user role
    const updateUserRole = async (userId, newRole) => {
        try {
            const response = await axios.put(`${API_URL}/${userId}`, { role: newRole });
            setSuccess(response.data.message);
            // Update the role of the user directly in the users list
            setUsers((prevUsers) => 
                prevUsers.map((user) => 
                    user.user_id === userId ? { ...user, role: newRole } : user
                )
            );
        } catch (err) {
            console.error('Error updating user role:', err);
            setError('Unable to update user role.');
        }
    };

    // Delete a user
    const deleteUser = async (userId) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;

        try {
            await axios.delete(`${API_URL}/${userId}`);
            setSuccess('User deleted successfully');
            // Update the list of users by filtering out the deleted user
            setUsers((prevUsers) => prevUsers.filter((user) => user.user_id !== userId));
        } catch (err) {
            console.error('Error deleting user:', err);
            setError('Unable to delete user.');
        }
    };

    // Reset form fields
    const resetForm = () => {
        setUsername('');
        setEmail('');
        setPassword('');
        setPhoneNumber('');
        setRole('Admin');
    };

    // Handle Sign Out
    const handleSignOut = () => {
        navigate('/'); // Redirect to login page
    };

    return (
        <div className="user-management-page">
            {/* Sidebar */}
            <div className="sidebar">
                <div className="project-name">Smart Security Patrol Robot</div>
                <ul>
                    <li onClick={() => navigate('/dashboard')}><i className="fas fa-home"></i><span>Home</span></li>
                    <li onClick={() => navigate('/robot-management')}><i className="fas fa-robot"></i><span>Robot Management</span></li>
                    <li onClick={() => navigate('/alerts')}><i className="fas fa-bell"></i><span>Alerts Management</span></li>
                    <li onClick={() => navigate('/patrol')}><i className="fas fa-shield-alt"></i><span>Patrol Management</span></li>
                    <li onClick={() => navigate('/schedule-monitoring')}><i className="fas fa-history"></i><span>Schedule Management</span></li>
                </ul>
            </div>

            {/* Main Content */}
            <div className="main-content">
                {/* Top Bar */}
                <div className="top-bar">
                    <h1>User Management</h1>
                    <button className="sign-out-btn" onClick={handleSignOut}>
                        Sign Out
                    </button>
                </div>

                {/* Global Alerts */}
                {error && <p className="error">{error}</p>}
                {success && <p className="success">{success}</p>}

                {/* Toggle for Current Users */}
                <button 
                    className="toggle-button" 
                    onClick={() => setShowCurrentUsers(!showCurrentUsers)}
                >
                    {showCurrentUsers ? 'Hide Current Users' : 'Show Current Users'}
                </button>

                {showCurrentUsers && (
                    <div className="current-users">
                        <h2>Current Users</h2>
                        <div className="user-table-wrapper">
                            <table className="user-table">
                                <thead>
                                    <tr>
                                        <th>User ID</th>
                                        <th>Username</th>
                                        <th>Email</th>
                                        <th>Phone</th>
                                        <th>Role</th>
                                        <th>Change Role</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((user) => (
                                        <tr key={user.user_id}>
                                            <td>{user.user_id}</td>
                                            <td>{user.username}</td>
                                            <td>{user.email}</td>
                                            <td>{user.phone_number ? user.phone_number : 'N/A'}</td>
                                            <td>{user.role}</td>
                                            <td>
                                                <select 
                                                    value={user.role} 
                                                    onChange={(e) => updateUserRole(user.user_id, e.target.value)}
                                                >
                                                    <option value="Admin">Admin</option>
                                                    <option value="Manager">Manager</option>
                                                </select>
                                            </td>
                                            <td>
                                                <button onClick={() => deleteUser(user.user_id)}>Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Toggle for Add New User */}
                <button 
                    className="toggle-button" 
                    onClick={() => setShowAddUser(!showAddUser)}
                >
                    {showAddUser ? 'Hide Add User' : 'Show Add User'}
                </button>

                {showAddUser && (
                    <div className="add-user">
                        <h2>Add New User</h2>
                        <form onSubmit={handleSubmit}>
                            <label>Username:</label>
                            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />

                            <label>Email:</label>
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

                            <label>Password:</label>
                            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

                            <label>Phone Number:</label>
                            <input type="text" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />

                            <label>Role:</label>
                            <select value={role} onChange={(e) => setRole(e.target.value)}>
                                <option value="Admin">Admin</option>
                                <option value="Manager">Manager</option>
                            </select>

                            <button type="submit">Create User</button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserManagement;
