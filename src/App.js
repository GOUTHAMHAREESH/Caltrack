import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import axios from 'axios';
import Home from './server/Frontend/Pages/Home';
import Users from './server/Frontend/Pages/Gallery';
import Menu from './server/Frontend/Pages/Menu';
import './server/Frontend/Styles/main.css';
import About from './server/Frontend/Pages/About';
import Appfooter from './server/Frontend/components/footer';
import Nav from './server/Frontend/components/Nav';
import NavScrolled from './server/Frontend/components/NavScrolled';
import Reservation from './server/Frontend/Pages/Reservation';
import Login from './server/Frontend/Pages/Login';
import Admin from './server/Frontend/Pages/Admin';
import Feedbacks from './server/Frontend/Pages/Feedbacks';
import 'bootstrap/dist/css/bootstrap.min.css';
import UserDashboard from './server/Frontend/Pages/UserDashboard';
import ApproveUsers from './server/Frontend/Pages/ApproveUsers';





function App() {
  const [navbar, setNavbar] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const location = useLocation();

  // Check for existing session on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUsername = localStorage.getItem('username');
    if (storedToken && storedUsername) {
      // Verify token with backend (optional)
      axios.get('http://localhost:8081/verify-token', {
        headers: { Authorization: `Bearer ${storedToken}` }
      })
        .then(() => {
          setIsLoggedIn(true);
          setUsername(storedUsername);
        })
        .catch(() => {
          localStorage.removeItem('token');
          localStorage.removeItem('username');
          setIsLoggedIn(false);
          setUsername('');
        });
    }
  }, []);

  // Axios interceptor to handle 401/500 errors
  useEffect(() => {
    const interceptor = axios.interceptors.response.use(
      response => response,
      error => {
        if (error.response && (error.response.status === 401 || error.response.status === 500)) {
          if (error.config.url !== 'http://localhost:8081/book') {
            localStorage.removeItem('token');
            localStorage.removeItem('username');
            setIsLoggedIn(false);
            setUsername('');
            window.location = '/Login';
          }
        }
        return Promise.reject(error);
      }
    );
    return () => axios.interceptors.response.eject(interceptor);
  }, []);

  const changeNav = () => {
    if (window.scrollY > 150) {
      setNavbar(true);
    } else {
      setNavbar(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', changeNav);
    return () => {
      window.removeEventListener('scroll', changeNav);
    };
  }, []);

  const isAdminPage = location.pathname.startsWith('/Admin');

  // Handle user login
  const handleLogin = (username, token) => {
    setIsLoggedIn(true);
    setUsername(username);
    localStorage.setItem('token', token);
    localStorage.setItem('username', username);
  };

  // Handle user logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    window.location = '/Login';
  };

  return (
    <div className='back'>
      {!isAdminPage && (
        <>
          <div className={navbar ? 'nav-hide' : 'nav'}>
            <Nav setIsLoggedIn={setIsLoggedIn} isLoggedIn={isLoggedIn} handleLogout={handleLogout} />
          </div>
          <div className={navbar ? 'nav-scrolled' : 'nav-scrolled-hide'}>
            <NavScrolled setIsLoggedIn={setIsLoggedIn} isLoggedIn={isLoggedIn} handleLogout={handleLogout} />
          </div>
        </>
      )}
      <div className='pt-5 mt-5'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Gallery" element={<Users />} />
          <Route path="/Menu" element={<Menu navbar={navbar} />} />
          <Route path="/Feedbacks" element={<Feedbacks username={username} />} />
          <Route path="/Reservation" element={<Reservation username={username} isLoggedIn={isLoggedIn} />} />
          <Route path="/About" element={<About />} />
          <Route path="/Login" element={<Login username={username} setUsername={setUsername} setIsLoggedIn={setIsLoggedIn} isLoggedIn={isLoggedIn} handleLogin={handleLogin} />} />
          <Route path="/Admin/*" element={<Admin />} />
          <Route path="/UserDashboard" element={<UserDashboard username={username} />} />
          <Route path="/Admin/UserApproval" element={<ApproveUsers />} />
        </Routes>
      </div>
      <footer className=''>
        <Appfooter />
      </footer>
    </div>
  );
}

export default App;