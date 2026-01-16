import React, { useState, useEffect } from 'react';
import { storage, STORAGE_KEYS } from '../../services/storage';
import { useAuth } from '../../context/AuthContext';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [blockedUsers, setBlockedUsers] = useState([]);
    const [blockedDevices, setBlockedDevices] = useState([]);
    const [message, setMessage] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        const allUsers = storage.getItem(STORAGE_KEYS.USERS) || [];
        // Filter out admin
        const registeredUsers = allUsers.filter(u => u.role !== 'admin');
        setUsers(registeredUsers);

        setBlockedUsers(storage.getItem('guppy_blocked_users') || []);
        setBlockedDevices(storage.getItem('guppy_blocked_devices') || []);
    };

    const toggleUserBlock = (email) => {
        let currentBlocked = storage.getItem('guppy_blocked_users') || [];
        if (currentBlocked.includes(email)) {
            currentBlocked = currentBlocked.filter(e => e !== email);
            setMessage(`Unblocked user ${email}`);
        } else {
            currentBlocked.push(email);
            setMessage(`Blocked user ${email}`);
        }
        storage.setItem('guppy_blocked_users', currentBlocked);
        loadData();
        setTimeout(() => setMessage(''), 3000);
    };

    // Since we don't have real device IDs from a backend, we can't easily "block device" 
    // for a specific user from this list unless we store their deviceId on registration.
    // For now, let's just show "Block User" which blocks their email account.
    // Real IP blocking requires server-side support.

    return (
        <div className="admin-page">
            <div className="admin-header">
                <h2>User Management</h2>
            </div>

            {message && <div className="success-message">{message}</div>}

            <div className="admin-content-card">
                <h3>Registered Users ({users.length})</h3>
                <div className="table-responsive">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Username</th>
                                <th>Joined Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="text-center">No registered users found.</td>
                                </tr>
                            ) : (
                                users.map(user => {
                                    const isBlocked = blockedUsers.includes(user.email);
                                    return (
                                        <tr key={user.id}>
                                            <td>{user.name}</td>
                                            <td>{user.email}</td>
                                            <td>{user.username}</td>
                                            <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                                            <td>
                                                <span className={`status-badge status-${isBlocked ? 'cancelled' : 'delivered'}`}>
                                                    {isBlocked ? 'Blocked' : 'Active'}
                                                </span>
                                            </td>
                                            <td>
                                                <button
                                                    className={`btn-small ${isBlocked ? 'btn-success' : 'btn-danger'}`}
                                                    onClick={() => toggleUserBlock(user.email)}
                                                >
                                                    {isBlocked ? 'Unblock' : 'Block'}
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="admin-content-card" style={{ marginTop: '2rem' }}>
                <h3>Blocked Devices</h3>
                <p style={{ color: '#aaa', fontSize: '0.9rem' }}>
                    * To block a device, use the "Block Current Device" feature if you detect malicious activity from a specific session.
                    (Currently, IP blocking is simulated as we are client-side only).
                </p>
                {/* Visual placeholder for future IP blocking features */}
                <div className="table-responsive">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Device ID / IP (Simulated)</th>
                                <th>Date Blocked</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td colSpan="3" className="text-center">No devices blocked.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminUsers;
