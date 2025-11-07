import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          Wanderlust
        </Link>
        <div className="nav-links">
          <Link
            to="/"
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Home
          </Link>
          <Link
            to="/trips"
            className={`nav-link ${location.pathname === '/trips' ? 'active' : ''}`}
          >
            Trips
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
