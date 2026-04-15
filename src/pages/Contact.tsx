import { useState } from 'react';
import { HeroSection } from '../components/HeroSection';
import { contactInfoData } from '../data/mockData';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div>
      <HeroSection
        title="Contact Us"
        subtitle="Get in Touch with RAM Building Constructions"
        image="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop"
      />

      <section className="contact-section">
        <h2 className="section-title">Contact Information</h2>
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-info-item">
              <h4>📞 Phone</h4>
              <p>{contactInfoData.phone}</p>
            </div>
            <div className="contact-info-item">
              <h4>📧 Email</h4>
              <p>{contactInfoData.email}</p>
            </div>
            <div className="contact-info-item">
              <h4>📍 Address</h4>
              <p>{contactInfoData.address}</p>
            </div>
            <div className="contact-info-item">
              <h4>⏰ Office Hours</h4>
              <p>
                Weekdays: {contactInfoData.hours.weekdays}
                <br />
                Weekends: {contactInfoData.hours.weekends}
              </p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            {submitted && (
              <div style={{
                backgroundColor: '#d4edda',
                color: '#155724',
                padding: '1rem',
                borderRadius: '4px',
                marginBottom: '1rem',
              }}>
                Thank you! We'll get back to you soon.
              </div>
            )}
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="submit-button">
              Send Message
            </button>
          </form>
        </div>
      </section>

      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 className="section-title">Office Locations</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h3 style={{ color: '#0066cc', marginBottom: '1rem' }}>Main Office</h3>
            <p style={{ color: '#666' }}>Construction Plaza, Building Avenue</p>
            <p style={{ color: '#666' }}>Sacramento, CA 95814</p>
            <p style={{ color: '#666', marginTop: '0.5rem' }}>📞 +1-916-385-5300</p>
          </div>
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h3 style={{ color: '#0066cc', marginBottom: '1rem' }}>Regional Office</h3>
            <p style={{ color: '#666' }}>Coming Soon</p>
            <p style={{ color: '#666' }}>Los Angeles, CA</p>
            <p style={{ color: '#666', marginTop: '0.5rem' }}>📞 Call Main Office</p>
          </div>
        </div>
      </section>
    </div>
  );
};
