import { useState } from 'react';
import { siteConfig } from '../data/mockData';
import '../styles/pages/contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submission - in real app, would send to backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', projectType: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="contact">
      {/* Page Header */}
      <section className="page-header contact-header">
        <h1>CONTACT US</h1>
        <p>Get in Touch with Our Team</p>
      </section>

      {/* Contact Content */}
      <section className="contact-content">
        <div className="contact-info">
          <h2>GET IN TOUCH</h2>
          <p>Have questions about your project? Our team is ready to help.</p>

          <div className="info-cards">
            <div className="info-card">
              <span className="info-icon">📞</span>
              <h4>Phone</h4>
              <p>{siteConfig.company.contact.phone}</p>
              <small>Available Mon-Fri, 9AM-6PM</small>
            </div>

            <div className="info-card">
              <span className="info-icon">📧</span>
              <h4>Email</h4>
              <p>{siteConfig.company.contact.email}</p>
              <small>We'll respond within 24 hours</small>
            </div>

            <div className="info-card">
              <span className="info-icon">📍</span>
              <h4>Office</h4>
              <p>{siteConfig.company.contact.office}</p>
              <small>Visit us for a consultation</small>
            </div>

            <div className="info-card">
              <span className="info-icon">🏢</span>
              <h4>Business</h4>
              <p>{siteConfig.company.fullName}</p>
              <small>{siteConfig.company.contact.nmls}</small>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          <h2>SEND US A MESSAGE</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <select
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                className="form-input"
              >
                <option value="">Select Project Type</option>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Renovation">Renovation</option>
                <option value="Consultation">Consultation</option>
              </select>
            </div>

            <div className="form-group">
              <textarea
                name="message"
                placeholder="Tell us about your project"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                className="form-input"
              ></textarea>
            </div>

            <button type="submit" className="form-btn">
              {submitted ? '✓ Message Sent!' : 'SEND MESSAGE'}
            </button>

            {submitted && (
              <p className="success-message">Thank you! We'll be in touch soon.</p>
            )}
          </form>
        </div>
      </section>

      {/* Service Areas */}
      <section className="service-areas">
        <h2>SERVICE AREAS</h2>
        <p>We serve throughout California and surrounding regions</p>
        <div className="areas-grid">
          <div className="area-tag">Sacramento</div>
          <div className="area-tag">San Francisco</div>
          <div className="area-tag">San Jose</div>
          <div className="area-tag">Los Angeles</div>
          <div className="area-tag">San Diego</div>
          <div className="area-tag">Oakland</div>
          <div className="area-tag">Stockton</div>
          <div className="area-tag">Davis</div>
          <div className="area-tag">Fresno</div>
          <div className="area-tag">Napa Valley</div>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="quick-contact">
        <h2>QUICK CONTACT OPTIONS</h2>
        <div className="quick-cards">
          <div className="quick-card">
            <h4>📋 Request a Quote</h4>
            <p>Get a detailed proposal for your project</p>
            <button className="quick-btn">START HERE</button>
          </div>
          <div className="quick-card">
            <h4>💼 Schedule Consultation</h4>
            <p>Meet with our project specialists</p>
            <button className="quick-btn">BOOK NOW</button>
          </div>
          <div className="quick-card">
            <h4>📱 Quick Call</h4>
            <p>Speak directly with our team</p>
            <button className="quick-btn">CALL US</button>
          </div>
        </div>
      </section>
    </div>
  );
}
