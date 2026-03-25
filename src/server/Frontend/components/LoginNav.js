import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../Styles/Nav.css';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import caltrackLogo from '../images/CalTrack-logo.png';

function LoginNav({ isLoggedIn, setIsLoggedIn, handleLogout }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header id="header">
      {/* Logo */}
      <div className="logo" onClick={() => navigate('/')}>
        <img src={caltrackLogo} alt="CalTrack Logo" />
      </div>

      {/* Nav Links */}
      <div className="nav-container">
        <nav>
          <ul>
            <li className={location.pathname === '/' ? 'active' : ''}>
              <NavLink to="/">Home</NavLink>
            </li>
            <li className={location.pathname === '/Gallery' ? 'active' : ''}>
              <NavLink to="/Gallery">Gallery</NavLink>
            </li>
            {isLoggedIn && (
              <>
                <li className={location.pathname === '/Menu' ? 'active' : ''}>
                  <NavLink to="/Menu">Daily Intake</NavLink>
                </li>
                <li className={location.pathname === '/Reservation' ? 'active' : ''}>
                  <NavLink to="/Reservation">Activity Log</NavLink>
                </li>
                <li className={location.pathname === '/About' ? 'active' : ''}>
                  <NavLink to="/About">Calorie Summary</NavLink>
                </li>
                <li className={location.pathname === '/bmi' ? 'active' : ''}>
                  <NavLink to="/bmi">BMI Calculator</NavLink>
                </li>
              </>
            )}
          </ul>
        </nav>

        <div className="nav-btn">
          {isLoggedIn ? (
            <button type="button" className="login" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <button type="button" className="login" disabled>
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default LoginNav;