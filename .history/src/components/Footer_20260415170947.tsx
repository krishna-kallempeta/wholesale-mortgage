import { Link } from 'react-router-dom';
import { siteConfig } from '../data/mockData';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3 className="footer-title">COMPANY</h3>
          <ul className="footer-links">
            {siteConfig.footerLinks.company.map((link, index) => (
              <li key={index}>
                <a href="#" className="footer-link">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">SERVICES</h3>
          <ul className="footer-links">
            {siteConfig.footerLinks.services.map((link, index) => (
              <li key={index}>
                <a href="#" className="footer-link">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">LEGAL</h3>
          <ul className="footer-links">
            {siteConfig.footerLinks.legal.map((link, index) => (
              <li key={index}>
                <a href="#" className="footer-link">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">CONTACT</h3>
          <p className="footer-contact">{siteConfig.company.contact.phone}</p>
          <p className="footer-contact">{siteConfig.company.contact.email}</p>
          <p className="footer-contact">{siteConfig.company.contact.office}</p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-copy">
          <p>Copyright © {new Date().getFullYear()} {siteConfig.company.fullName} - All Rights Reserved</p>
        </div>
        <div className="social-links">
          <a href="#" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="#" target="_blank" rel="noopener noreferrer">Twitter</a>
          <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
