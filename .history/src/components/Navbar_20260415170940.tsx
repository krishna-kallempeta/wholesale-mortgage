import { Link } from 'react-router-dom';
import { siteConfig } from '../data/mockData';
import '../styles/navbar.css';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🏗️</span>
          <span className="logo-text">{siteConfig.company.name}</span>
        </Link>

        <button className="menu-toggle" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          {siteConfig.navigation.map((item) => (
            <li key={item.path} className="nav-item">
              <Link 
                to={item.path} 
                className="nav-link"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="nav-item">
            <Link 
              to="/contact" 
              className="nav-link contact-btn"
              onClick={() => setIsMenuOpen(false)}
            >
              Get Quote
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
