import React from 'react';
import { Route, Routes, Navigate, Link, useNavigate } from 'react-router-dom';
import AdminDashboard from '../components/AdminDashboard';

// Add some styles for the admin navigation
import '../Styles/AdminDashboard.css';

function Admin() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userId');
    navigate('/Login');
  };

  return (
    <div className="admin-container">
      <nav className="admin-nav mb-4 d-flex justify-content-between align-items-center">
        <ul className="nav nav-tabs">
          <li className="nav-item">
            <Link to="/admin/dashboard" className={`nav-link ${window.location.pathname === '/admin/dashboard' ? 'active' : ''}`}>
              Dashboard
            </Link>
          </li>
        </ul>
        <button onClick={handleLogout} className="btn btn-outline-danger">
          Logout
        </button>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/admin/dashboard" />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="*" element={<Navigate to="/admin/dashboard" />} />

      </Routes>
    </div>
  );
}

export default Admin;


