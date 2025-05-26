import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminNav from '../components/AdminNav'; // Adjust path as per your project
import '../Styles/Admin.css'; // Same CSS used for Bookings

const ApproveUsers = () => {
  const [pendingUsers, setPendingUsers] = useState([]);
  const [approvedUsers, setApprovedUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:8081/users'); // Adjust if needed
      console.log('Fetched users:', response.data);

      // Map users to unify id_proof field from backend's id_proof_path
      const users = response.data.map(user => ({
        ...user,
        id_proof: user.id_proof_path,  // unified field for ease of use in UI
      }));

      const pending = users.filter(user => user.status === 'pending');
      const approved = users.filter(user => user.status === 'approved');

      // Debug logs
      console.log('Pending users:', pending.map(u => ({ id: u.id, id_proof: u.id_proof })));
      console.log('Approved users:', approved.map(u => ({ id: u.id, id_proof: u.id_proof })));

      setPendingUsers(pending);
      setApprovedUsers(approved);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleApprove = async (id) => {
    try {
      await axios.put(`http://localhost:8081/users/${id}/approve`);
      const approvedUser = pendingUsers.find(u => u.id === id);
      setPendingUsers(prev => prev.filter(u => u.id !== id));
      setApprovedUsers(prev => [...prev, { ...approvedUser, status: 'approved' }]);
    } catch (error) {
      console.error('Error approving user:', error);
    }
  };

  const handleRemove = async (id) => {
    try {
      await axios.delete(`http://localhost:8081/users/${id}`);
      setPendingUsers(prev => prev.filter(u => u.id !== id));
      setApprovedUsers(prev => prev.filter(u => u.id !== id));
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  return (
    <>
      <AdminNav />
      <div className="container">
        {/* Approved Users Table */}
        <div className="box">
          <h2 className="reservation-heading">Approved Users</h2>
          <table className="reservation-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>Phone</th>
                <th>ID Proof</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {approvedUsers.length === 0 && (
                <tr><td colSpan="8">No approved users</td></tr>
              )}
              {approvedUsers.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.full_name}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>
                    {user.id_proof ? (
                      <a
                        href={`http://localhost:8081/uploads/${encodeURIComponent(user.id_proof)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View
                      </a>
                    ) : (
                      <span>No document</span>
                    )}
                  </td>
                  <td>Approved</td>
                  <td>
                    <button className="button remove" onClick={() => handleRemove(user.id)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pending Users Table */}
        <div className="box">
          <h2 className="reservation-heading">Pending Users</h2>
          <table className="reservation-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>Phone</th>
                <th>ID Proof</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingUsers.length === 0 && (
                <tr><td colSpan="8">No pending users</td></tr>
              )}
              {pendingUsers.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.full_name}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>
                    {user.id_proof ? (
                      <a
                        href={`http://localhost:8081/uploads/${encodeURIComponent(user.id_proof)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View
                      </a>
                    ) : (
                      <span>No document</span>
                    )}
                  </td>
                  <td>{user.status}</td>
                  <td>
                    <button className="button accept" onClick={() => handleApprove(user.id)}>
                      Approve
                    </button>
                    <button className="button remove" onClick={() => handleRemove(user.id)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default ApproveUsers;
