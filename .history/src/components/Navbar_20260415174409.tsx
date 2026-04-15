import { Link, useLocation } from 'react-router-dom';
import { navLinks } from '../data/mockData';
import '../styles/global.css';

export const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="navbar-logo-icon">🏢</span>
          <span>RAM   MORTGAGE</span>
          <br></br>
             <span>WHOLESELL  MORTGAGE</span>
        </Link>
        <ul className="navbar-links">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                to={link.href}
                style={{
                  color: location.pathname === link.href ? '#0066cc' : '#333',
                  fontWeight: location.pathname === link.href ? '600' : '500',
                }}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};
