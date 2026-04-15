import { Link } from 'react-router-dom';
import { navLinks } from '../data/mockData';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>About Us</h4>
          <p>
            RAM Building Constructions is a leading construction company dedicated to delivering
            high-quality building solutions for residential, commercial, and infrastructure projects.
          </p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-section">
          <h4>Services</h4>
          <ul>
            <li><a href="#services">Residential Construction</a></li>
            <li><a href="#services">Commercial Building</a></li>
            <li><a href="#services">Project Management</a></li>
            <li><a href="#services">Consulting Services</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact Info</h4>
          <p>📞 +1-916-385-5300</p>
          <p>📧 info@rambuildingconstructions.com</p>
          <p>📍 Sacramento, CA 95814</p>
          <div className="social-links">
            <a href="#facebook" title="Facebook">f</a>
            <a href="#twitter" title="Twitter">𝕏</a>
            <a href="#linkedin" title="LinkedIn">in</a>
            <a href="#youtube" title="YouTube">▶</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {currentYear} RAM Building Constructions. All Rights Reserved.</p>
        <p>Excellence in Construction, Excellence in Service.</p>
      </div>
    </footer>
  );
};
