import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import axios from 'axios';

// Admin components are now handled through Admin.jsx
import Home from './server/Frontend/Pages/Home';
import Users from './server/Frontend/Pages/Gallery';
import Menu from './server/Frontend/Pages/Menu';
import About from './server/Frontend/Pages/About';
import Reservation from './server/Frontend/Pages/ActivityLogger';
import Login from './server/Frontend/Pages/Login';
import Admin from './server/Frontend/Pages/Admin';
import BMICalculator from './server/Frontend/Pages/BMICalculator';
import HealthGoalsPage from './server/Frontend/components/HealthGoalsPage';

import Appfooter from './server/Frontend/components/footer';
import Nav from './server/Frontend/components/Nav';
import NavScrolled from './server/Frontend/components/NavScrolled';
import LoginNav from './server/Frontend/components/LoginNav';

import './server/Frontend/Styles/main.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [navbar, setNavbar] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const location = useLocation();

  // Check login on app load
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUsername = localStorage.getItem('username');

    if (storedToken && storedUsername) {
      axios.get('http://localhost:8082/verify-token', {
        headers: { Authorization: `Bearer ${storedToken}` }
      })
        .then(() => {
          setIsLoggedIn(true);
          setUsername(storedUsername);
        })
        .catch(() => {
          localStorage.removeItem('token');
          localStorage.removeItem('username');
          localStorage.removeItem('userId');
          setIsLoggedIn(false);
          setUsername('');
        });
    }
  }, []);

  // Axios interceptor
  useEffect(() => {
    const interceptor = axios.interceptors.response.use(
      res => res,
      err => {
        if (
          err.response &&
          (err.response.status === 401 || err.response.status === 500)
        ) {
          if (err.config.url !== 'http://localhost:8082/book') {
            localStorage.removeItem('token');
            localStorage.removeItem('username');
            localStorage.removeItem('userId');
            setIsLoggedIn(false);
            setUsername('');
            window.location = '/Login';
          }
        }
        return Promise.reject(err);
      }
    );
    return () => axios.interceptors.response.eject(interceptor);
  }, []);

  // Navbar scroll effect
  useEffect(() => {
    const changeNav = () => {
      setNavbar(window.scrollY > 150);
    };
    window.addEventListener('scroll', changeNav);
    return () => window.removeEventListener('scroll', changeNav);
  }, []);

  const isAdminPage = location.pathname.startsWith('/admin');
  const isLoginPage = location.pathname === '/Login';

  const handleLogin = (username, token) => {
    setIsLoggedIn(true);
    setUsername(username);
    localStorage.setItem('token', token);
    localStorage.setItem('username', username);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('userId');
    window.location = '/Login';
  };

  const PrivateRoute = ({ element }) => {
    const token = localStorage.getItem('token');
    return token ? element : <Navigate to="/Login" />;
  };

  return (
    <div className="back">
      {/* Navbars */}
      {!isAdminPage && (
        <>
          {isLoginPage ? (
            <LoginNav setIsLoggedIn={setIsLoggedIn} isLoggedIn={isLoggedIn} handleLogout={handleLogout} />
          ) : (
            <div className="navbar-wrapper">
              <div style={{ display: navbar ? 'none' : 'block' }}>
                <Nav setIsLoggedIn={setIsLoggedIn} isLoggedIn={isLoggedIn} handleLogout={handleLogout} />
              </div>
              <div style={{ display: navbar ? 'block' : 'none' }}>
                <NavScrolled setIsLoggedIn={setIsLoggedIn} isLoggedIn={isLoggedIn} handleLogout={handleLogout} />
              </div>
            </div>
          )}
        </>
      )}

      {/* Page Content */}
      <div className={!isAdminPage && !isLoginPage ? 'pt-5 mt-5' : ''}>
        <Routes>
          <Route
            path="/Login"
            element={
              isLoggedIn ? (
                <Navigate to="/" />
              ) : (
                <Login
                  username={username}
                  setUsername={setUsername}
                  setIsLoggedIn={setIsLoggedIn}
                  isLoggedIn={isLoggedIn}
                  handleLogin={handleLogin}
                />
              )
            }
          />
          <Route path="/admin/*" element={<Admin />} />
          <Route path="/" element={<Home />} />
          <Route path="/Gallery" element={<Users />} />
          <Route path="/Menu" element={<PrivateRoute element={<Menu navbar={navbar} />} />} />
          <Route path="/bmi" element={<PrivateRoute element={<BMICalculator />} />} />
          <Route path="/Reservation" element={<PrivateRoute element={<Reservation username={username} isLoggedIn={isLoggedIn} />} />} />
          <Route path="/About" element={<PrivateRoute element={<About />} />} />
          <Route path="/health-goals" element={<PrivateRoute element={<HealthGoalsPage />} />} />
        </Routes>
      </div>

      {/* Footer */}
      {!isLoginPage && (
        <footer>
          <Appfooter />
        </footer>
      )}
    </div>
  );
}

export default App;