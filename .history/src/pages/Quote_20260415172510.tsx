import { useState } from 'react';
import { HeroSection } from '../components/HeroSection';

export const Quote = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    budget: '',
    timeline: '',
    description: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Quote request submitted:', formData);
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      projectType: '',
      budget: '',
      timeline: '',
      description: '',
    });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div>
      <HeroSection
        title="Request a Quote"
        subtitle="Get a Free Quote for Your Construction Project"
        image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=600&fit=crop"
      />

      <section className="contact-section" style={{ maxWidth: '800px' }}>
        <h2 className="section-title">Project Quote Form</h2>
        <p className="section-subtitle">Fill out the form below and we'll provide you with a detailed quote</p>

        <form style={{ maxWidth: '600px', margin: '0 auto' }} onSubmit={handleSubmit}>
          {submitted && (
            <div style={{
              backgroundColor: '#d4edda',
              color: '#155724',
              padding: '1rem',
              borderRadius: '4px',
              marginBottom: '1rem',
            }}>
              Thank you! Our team will review your request and contact you within 24 hours.
            </div>
          )}

          <div className="form-group">
            <label htmlFor="name">Full Name</label>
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
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="projectType">Project Type</label>
            <select
              id="projectType"
              name="projectType"
              value={formData.projectType}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontFamily: 'inherit',
              }}
            >
              <option value="">Select Project Type</option>
              <option value="residential">Residential Construction</option>
              <option value="commercial">Commercial Building</option>
              <option value="renovation">Renovation</option>
              <option value="extension">Extension</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="budget">Estimated Budget</label>
            <select
              id="budget"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontFamily: 'inherit',
              }}
            >
              <option value="">Select Budget Range</option>
              <option value="50k-100k">$50,000 - $100,000</option>
              <option value="100k-250k">$100,000 - $250,000</option>
              <option value="250k-500k">$250,000 - $500,000</option>
              <option value="500k-1m">$500,000 - $1,000,000</option>
              <option value="1m+">$1,000,000+</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="timeline">Project Timeline</label>
            <select
              id="timeline"
              name="timeline"
              value={formData.timeline}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontFamily: 'inherit',
              }}
            >
              <option value="">Select Timeline</option>
              <option value="immediate">Immediate (Next 3 months)</option>
              <option value="3-6months">3-6 Months</option>
              <option value="6-12months">6-12 Months</option>
              <option value="flexible">Flexible</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="description">Project Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Please describe your project in detail..."
              required
            />
          </div>

          <button type="submit" className="submit-button">
            Request Quote
          </button>
        </form>
      </section>

      <section style={{ padding: '4rem 2rem', backgroundColor: '#f0f4f8', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 className="section-title">Why Get a Quote from RAM?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#0066cc', marginBottom: '1rem' }}>✓ Free Consultation</h3>
            <p style={{ color: '#666' }}>Get expert advice without any obligation or hidden costs.</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#0066cc', marginBottom: '1rem' }}>✓ Detailed Analysis</h3>
            <p style={{ color: '#666' }}>Comprehensive project analysis and cost breakdown provided.</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#0066cc', marginBottom: '1rem' }}>✓ Fast Response</h3>
            <p style={{ color: '#666' }}>We respond within 24 hours with your custom quote.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
