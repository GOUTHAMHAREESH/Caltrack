import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../Styles/Nav.css';
import {
  NavLink,
  useLocation,
  Link,
  useNavigate
} from "react-router-dom";

// Import your logo image
import taxitelLogo from '../images/Taxitel-logo.png';

function NavScrolled({ isLoggedIn, setIsLoggedIn }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('/Login');
  };

  return (
    <div className='p-3 mx-auto row' id='header'>
      <img
        alt="Taxitel logo"
        className="img-responsive-scrolled logo-top d-block p-3 col-md-2"
        src={taxitelLogo}
      />
      <ul className='scrolled-nav col-md-10'>
        <li id="scrolled-item" className={location.pathname === '/' ? 'active' : ''}>
          <NavLink to="/">Home</NavLink>
        </li>

        <li id="scrolled-item" className={location.pathname === '/Gallery' ? 'active' : ''}>
          <NavLink to="/Gallery">Gallery</NavLink>
        </li>

        <li id="scrolled-item" className={location.pathname === '/Menu' ? 'active' : ''}>
          <NavLink to="/Menu">Available Cabs</NavLink>
        </li>

        {isLoggedIn && (
          <li id="scrolled-item" className={location.pathname === '/Feedbacks' ? 'active' : ''}>
            <NavLink to="/Feedbacks">Feedbacks</NavLink>
          </li>
        )}

        <li id="scrolled-item" className={location.pathname === '/Reservation' ? 'active' : ''}>
          <NavLink to="/Reservation">Cab Booking</NavLink>
        </li>

        <li id="scrolled-item" className={location.pathname === '/About' ? 'active' : ''}>
          <NavLink to="/About">About</NavLink>
        </li>

        {isLoggedIn ? (
          <>
            <li id="sidebar" className={location.pathname === '/UserDashboard' ? 'active' : ''}>
              <NavLink to="/UserDashboard">User Dashboard</NavLink>
            </li>
            <button type="button" className='login' onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to='/Login'><button type="button" className='login'>Login</button></Link>
        )}
      </ul>
    </div>
  );
}

export default NavScrolled;
